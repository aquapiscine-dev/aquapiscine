// Migrare date payload.db (SQLite) -> Postgres (Payload collections: users, clienti, comenzi, leads, preferences)
// Ruleaza: node scripts/migrate-sqlite-to-pg.mjs
import Database from "better-sqlite3";
import postgres from "postgres";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const TABLES = [
  "users",
  "clienti",
  "comenzi",
  "leads",
  "payload_preferences",
  "payload_preferences_rels",
  "payload_locked_documents",
  "payload_locked_documents_rels",
];

const JSON_COLS = new Set(["produse", "configuratie", "value", "data"]);

const lite = new Database(path.join(root, "payload.db"), { readonly: true });
const sql = postgres(process.env.DATABASE_URL, {
  ssl: "require",
  max: 1,
  connect_timeout: 30,
});

// tipurile reale din Postgres pentru fiecare coloana
const colTypes = {};
for (const t of TABLES) {
  const rows = await sql`
    SELECT column_name, data_type
    FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = ${t}
  `;
  colTypes[t] = Object.fromEntries(rows.map((r) => [r.column_name, r.data_type]));
}

let total = 0;
for (const table of TABLES) {
  const types = colTypes[table];
  if (!types) {
    console.log(`!! tabela ${table} nu exista in PG, skip`);
    continue;
  }
  const rows = lite.prepare(`SELECT * FROM "${table}"`).all();
  if (!rows.length) {
    console.log(`${table}: 0 randuri`);
    continue;
  }
  const cols = Object.keys(types);
  for (const row of rows) {
    const data = {};
    for (const col of cols) {
      let v = row[col];
      if (v === undefined) continue;
      const type = types[col];
      if (type === "boolean") v = v === null ? null : !!v;
      else if (type === "jsonb" || JSON_COLS.has(col)) {
        if (typeof v === "string") {
          try {
            v = JSON.parse(v);
          } catch {
            /* pastreaza string */
          }
        }
      } else if (type === "numeric" || type === "integer" || type === "double precision") {
        if (v !== null) v = Number(v);
      }
      data[col] = v;
    }
    await sql`INSERT INTO ${sql(table)} ${sql(data)}`;
    total++;
  }
  console.log(`${table}: ${rows.length} randuri mutate`);
}

console.log(`Total: ${total} randuri`);
await sql.end();
lite.close();
