// Import greutati dupa sku: /tmp/product_weights2.json (spec+feed) + tiers A/B (descriere/nume)
// -> Supabase products.weight + Payload produse.greutate
import fs from "fs";
import postgres from "postgres";

const env = fs.readFileSync(".env.local", "utf8");
const DB_URL = env.match(/DATABASE_URL=["']?([^"'\n]+)/)[1].trim();
const BASE = "http://localhost:3000/api";
const sql = postgres(DB_URL, { ssl: "require", max: 2 });

// sku -> weight
const bySku = {};
const spec = JSON.parse(fs.readFileSync("/tmp/product_weights2.json", "utf8"));
for (const [sku, r] of Object.entries(spec)) bySku[sku] = r.weight;
const tiers = JSON.parse(fs.readFileSync("/tmp/weights_tiers.json", "utf8"));
for (const t of [...tiers.A, ...tiers.B]) bySku[t.sku] = t.weight;

console.log(`${Object.keys(bySku).length} greutati de importat`);

// --- Supabase ---
const skus = Object.keys(bySku);
const rows = await sql`SELECT id, sku FROM products WHERE sku = ANY(${skus}) AND weight IS NULL`;
let sbOk = 0;
for (const r of rows) {
  await sql`UPDATE products SET weight = ${bySku[r.sku]} WHERE id = ${r.id}`;
  sbOk++;
}
console.log(`Supabase: ${sbOk} actualizate`);

// --- Payload (dupa sku) ---
async function api(path, { method = "GET", body, token } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `JWT ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status}`);
  return json;
}
const login = await api("/users/login/", { method: "POST", body: { email: "admin@aquapiscine.ro", password: "Admin2026!" } });
const token = login.token;

// sku -> payload id (toate paginile)
const payloadBySku = {};
let page = 1;
for (;;) {
  const res = await api(`/produse/?limit=100&page=${page}&depth=0`, { token });
  for (const d of res.docs ?? []) if (d.sku) payloadBySku[d.sku] = d.id;
  if (!res.hasNextPage) break;
  page++;
}
let pOk = 0;
for (const [sku, weight] of Object.entries(bySku)) {
  const pid = payloadBySku[sku];
  if (!pid) continue;
  await api(`/produse/${pid}`, { method: "PATCH", token, body: { greutate: weight } });
  pOk++;
}
console.log(`Payload: ${pOk} actualizate`);
await sql.end();
