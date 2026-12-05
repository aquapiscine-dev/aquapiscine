// Reseteaza secventele serial dupa importul cu ID-uri explicite (payload.db -> PG)
import postgres from "postgres";

const TABLES = [
  "users",
  "users_sessions",
  "categorii",
  "branduri",
  "produse",
  "produse_gallery",
  "media",
  "comenzi",
  "clienti",
  "leads",
  "payload_migrations",
  "payload_kv",
  "payload_locked_documents",
  "payload_locked_documents_rels",
  "payload_preferences",
  "payload_preferences_rels",
];

const sql = postgres(process.env.DATABASE_URL, { ssl: "require", max: 1, connect_timeout: 30 });

for (const t of TABLES) {
  const seqRows = await sql`SELECT pg_get_serial_sequence(${t}, 'id') AS s`;
  const seq = seqRows[0]?.s;
  if (!seq) continue;
  const maxRows = await sql.unsafe(`SELECT MAX(id) AS m FROM "${t}"`);
  const max = maxRows[0]?.m ?? 0;
  // is_called=false cand tabelul e gol -> urmatorul id = 1
  await sql.unsafe(`SELECT setval('${seq}', ${max > 0 ? max : 1}, ${max > 0})`);
  console.log(`${t}: seq=${seq} max=${max}`);
}
await sql.end();
