import postgres from "postgres";

function getDatabaseUrl(): string | null {
  return (
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.DATABASE_URL_UNPOOLED ||
    (typeof import.meta !== "undefined" && import.meta.env ? import.meta.env.DATABASE_URL : null) ||
    null
  );
}

let sqlInstance: postgres.Sql | null = null;

export function getSql(): postgres.Sql | null {
  if (sqlInstance) return sqlInstance;

  const url = getDatabaseUrl();
  if (!url) {
    return null;
  }

  try {
    sqlInstance = postgres(url, {
      ssl: "require",
      max: 10,
      idle_timeout: 20,
      connect_timeout: 10,
    });
    return sqlInstance;
  } catch (err) {
    console.error("[db] Failed to initialize PostgreSQL connection:", err);
    return null;
  }
}

/**
 * Initializes the required table schema if it does not already exist.
 */
export async function initDatabase(): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;

  try {
    await sql`
      CREATE TABLE IF NOT EXISTS portfolio_resources (
        key VARCHAR(50) PRIMARY KEY,
        data JSONB NOT NULL,
        updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
    `;
    return true;
  } catch (err) {
    console.error("[db] Error initializing table 'portfolio_resources':", err);
    return false;
  }
}

/**
 * Fetches a resource by key from the database.
 * Falls back to the provided fallback value if the database is unavailable or data is missing.
 */
export async function getResource<T>(key: string, fallback: T): Promise<T> {
  const sql = getSql();
  if (!sql) return fallback;

  try {
    const rows = await sql<{ data: T }[]>`
      SELECT data FROM portfolio_resources WHERE key = ${key} LIMIT 1
    `;

    if (rows.length > 0 && rows[0]?.data !== undefined) {
      return rows[0].data;
    }
  } catch (err) {
    console.warn(`[db] Failed to fetch resource '${key}' from database, using fallback:`, err);
  }

  return fallback;
}

/**
 * Saves (upserts) a resource in the database.
 */
export async function saveResource(key: string, data: unknown): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;

  try {
    // Ensure table exists
    await initDatabase();

    await sql`
      INSERT INTO portfolio_resources (key, data, updated_at)
      VALUES (${key}, ${sql.json(data as any)}, CURRENT_TIMESTAMP)
      ON CONFLICT (key)
      DO UPDATE SET
        data = EXCLUDED.data,
        updated_at = CURRENT_TIMESTAMP
    `;
    return true;
  } catch (err) {
    console.error(`[db] Failed to save resource '${key}' to database:`, err);
    return false;
  }
}

/**
 * Checks connection health to the database.
 */
export async function checkDatabaseHealth(): Promise<{ ok: boolean; message: string; timestamp?: string }> {
  const sql = getSql();
  if (!sql) {
    return { ok: false, message: "DATABASE_URL is not configured" };
  }

  try {
    const rows = await sql<{ now: string }[]>`SELECT NOW() as now`;
    return {
      ok: true,
      message: "Connected to PostgreSQL database",
      timestamp: rows[0]?.now,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, message: msg };
  }
}
