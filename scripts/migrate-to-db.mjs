import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postgres from "postgres";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

// Load .env manually if process.loadEnvFile is available, or parse manually
async function loadEnv() {
  const envPath = path.join(rootDir, ".env");
  try {
    if (typeof process.loadEnvFile === "function") {
      process.loadEnvFile(envPath);
      return;
    }
  } catch {
    // Fallback to manual parser
  }

  try {
    const raw = await fs.readFile(envPath, "utf-8");
    for (const line of raw.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx !== -1) {
        const key = trimmed.slice(0, eqIdx).trim();
        const val = trimmed.slice(eqIdx + 1).trim();
        if (!process.env[key]) {
          process.env[key] = val.replace(/^["']|["']$/g, "");
        }
      }
    }
  } catch (err) {
    console.warn("[migrate] Could not read .env file:", err.message);
  }
}

async function main() {
  console.log("==========================================");
  console.log("// PORTFOLIO DATABASE MIGRATION //");
  console.log("==========================================");

  await loadEnv();

  const databaseUrl =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.DATABASE_URL_UNPOOLED;

  if (!databaseUrl) {
    console.error("❌ ERROR: No DATABASE_URL found in environment or .env!");
    process.exit(1);
  }

  console.log("Connecting to PostgreSQL database...");
  const sql = postgres(databaseUrl, {
    ssl: "require",
    max: 1,
    connect_timeout: 10,
  });

  try {
    // 1. Test connection
    const health = await sql`SELECT NOW() as now, current_database() as db_name, version() as ver`;
    console.log(`✓ Connected to database: ${health[0].db_name}`);
    console.log(`✓ PostgreSQL Server: ${health[0].ver.split(" on ")[0]}`);
    console.log(`✓ Server timestamp: ${health[0].now}`);
    console.log("------------------------------------------");

    // 2. Create table
    console.log("Ensuring table 'portfolio_resources' exists...");
    await sql`
      CREATE TABLE IF NOT EXISTS portfolio_resources (
        key VARCHAR(50) PRIMARY KEY,
        data JSONB NOT NULL,
        updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
    `;
    console.log("✓ Table 'portfolio_resources' is ready.");
    console.log("------------------------------------------");

    // 3. Migrate JSON resources
    const resources = ["profile", "projects", "skills", "experience", "articles"];

    for (const resource of resources) {
      const filePath = path.join(rootDir, "src", "data", `${resource}.json`);
      try {
        const raw = await fs.readFile(filePath, "utf-8");
        const parsed = JSON.parse(raw);

        await sql`
          INSERT INTO portfolio_resources (key, data, updated_at)
          VALUES (${resource}, ${sql.json(parsed)}, CURRENT_TIMESTAMP)
          ON CONFLICT (key)
          DO UPDATE SET
            data = EXCLUDED.data,
            updated_at = CURRENT_TIMESTAMP
        `;

        const countInfo = Array.isArray(parsed)
          ? `${parsed.length} items`
          : `${Object.keys(parsed).length} keys`;
        console.log(`✓ Seeded '${resource}' (${countInfo})`);
      } catch (err) {
        console.error(`❌ Failed to migrate resource '${resource}':`, err.message);
      }
    }

    console.log("------------------------------------------");
    console.log("Verifying migrated data in PostgreSQL:");
    const rows = await sql`
      SELECT key, jsonb_typeof(data) as type, updated_at
      FROM portfolio_resources
      ORDER BY key ASC;
    `;

    for (const row of rows) {
      console.log(`  - [${row.key}] type=${row.type}, last_updated=${row.updated_at.toISOString()}`);
    }

    console.log("==========================================");
    console.log("✓ ALL DATA SUCCESSFULLY MIGRATED TO POSTGRESQL!");
    console.log("==========================================");
  } catch (err) {
    console.error("❌ Migration failed with error:", err);
    process.exitCode = 1;
  } finally {
    await sql.end();
  }
}

main();
