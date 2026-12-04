// Import greutati din /tmp/product_weights.json -> Supabase products.weight + Payload produse.greutate
import fs from "fs";
import postgres from "postgres";

const env = fs.readFileSync(".env.local", "utf8");
const DB_URL = env.match(/DATABASE_URL=["']?([^"'\n]+)/)[1].trim();
const BASE = "http://localhost:3000/api";
const weights = JSON.parse(fs.readFileSync("/tmp/product_weights.json", "utf8"));
const sql = postgres(DB_URL, { ssl: "require", max: 2 });

// --- Supabase ---
const ids = Object.keys(weights).map(Number);
const rows = await sql`SELECT id, legacy_path FROM products WHERE id = ANY(${ids})`;
let sbOk = 0;
for (const r of rows) {
  await sql`UPDATE products SET weight = ${weights[r.id]} WHERE id = ${r.id}`;
  sbOk++;
}
console.log(`Supabase: ${sbOk} produse actualizate`);

// --- Payload ---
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

// legacy_path -> greutate
const byPath = {};
for (const r of rows) if (r.legacy_path) byPath[r.legacy_path] = weights[r.id];

// toate produsele din Payload (pagini de 100)
let page = 1, patched = 0, total = 0;
for (;;) {
  const res = await api(`/produse/?limit=100&page=${page}&depth=0&select[legacyPath]=true`, { token });
  for (const d of res.docs ?? []) {
    total++;
    const lp = d.legacyPath;
    if (lp && byPath[lp] != null) {
      await api(`/produse/${d.id}`, { method: "PATCH", token, body: { greutate: byPath[lp] } });
      patched++;
    }
  }
  if (!res.hasNextPage) break;
  page++;
}
console.log(`Payload: ${patched}/${total} produse actualizate`);
await sql.end();
