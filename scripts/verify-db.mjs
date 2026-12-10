import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postgres from "postgres";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

async function main() {
  const envRaw = await fs.readFile(path.join(rootDir, ".env"), "utf-8");
  for (const line of envRaw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const idx = trimmed.indexOf("=");
    if (idx !== -1) {
      const k = trimmed.slice(0, idx).trim();
      const v = trimmed.slice(idx + 1).trim();
      if (!process.env[k]) process.env[k] = v;
    }
  }

  const sql = postgres(process.env.DATABASE_URL, { ssl: "require" });
  const rows = await sql`
    SELECT key, jsonb_typeof(data) as type, updated_at
    FROM portfolio_resources
    ORDER BY key ASC;
  `;
  console.log("Database records in 'portfolio_resources':");
  for (const r of rows) {
    console.log(`  - [${r.key}] (${r.type}) updated at ${r.updated_at.toISOString()}`);
  }

  const profileRow = await sql`SELECT data FROM portfolio_resources WHERE key = 'profile'`;
  console.log("\nSample Live Profile Verification:");
  console.log("  Name:    ", profileRow[0].data.name);
  console.log("  Role:    ", profileRow[0].data.role);
  console.log("  Bio:     ", profileRow[0].data.shortBio);
  console.log("  Headline:", profileRow[0].data.headline);
  console.log("  About:   ", profileRow[0].data.about?.headline);

  const projectsRow = await sql`SELECT data FROM portfolio_resources WHERE key = 'projects'`;
  console.log("\nSample Live Projects Count:", projectsRow[0].data.length);

  await sql.end();
}

main().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
