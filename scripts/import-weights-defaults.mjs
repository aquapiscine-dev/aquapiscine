// Greutati implicite pe categorie pentru produsele ramase fara greutate
// -> Supabase products.weight + Payload produse.greutate (dupa sku)
import fs from "fs";
import postgres from "postgres";

const env = fs.readFileSync(".env.local", "utf8");
const DB_URL = env.match(/DATABASE_URL=["']?([^"'\n]+)/)[1].trim();
const BASE = "http://localhost:3000/api";
const sql = postgres(DB_URL, { ssl: "require", max: 2 });

// categoria -> greutate implicita kg (estimari, revizuibile manual in admin)
const DEFAULTS = {
  // sigur paletizat
  "Piscine Isoblok": 300,
  "Piscine fibră de sticlă": 300,
  "Căzi hidromasaj": 300,
  "Cabine saune": 250,
  "Kituri filtrare": 100,
  "Pompe de caldură": 70,
  "Dale si borduri": 40,
  "Înot contracurent": 40,
  // mediu-greu
  "Schimbătoare de căldură": 20,
  "Filtre piscină": 20,
  "Liner și accesorii": 15,
  "Prelate și derulatoare": 15,
  "Acoperire lamelara": 20,
  "Acoperire policarbonat": 20,
  "Hidroizolatii": 20,
  "Generatoare de abur": 15,
  "Scări și balustrade": 15,
  "Lemn și accesorii": 15,
  "Substanțe pentru tratare": 15,
  "Echipamente exterioare": 10,
  "Mozaic": 15,
  "Adezivi": 10,
  "Aparate electroliză și hidroliză": 12,
  "Aspiratoare automate": 12,
  "Aspiratoare manuale": 8,
  "Echipamente de curățare": 8,
  "Pompe piscină": 15,
  "Sobe electrice": 8,
  "Încălzitoare electrice": 8,
  "Tablouri electrice comandă": 8,
  // mediu
  "Pompe dozatoare": 8,
  "Panouri de comandă": 5,
  "Sterilizatoare UV": 5,
  "Adezivi lipire PVC": 5,
  "Țevi și fitinguri": 3,
  // mic
  "Iluminare piscine": 1.5,
  "Componente ABS": 1,
  "Piese schimb filtre": 1,
  "Piese schimb ABS": 1,
  "Piese schimb pompe": 2,
  "Arome și soluții de curățare": 2,
  "Truse de analiză": 2,
  "Accesorii piscine": 2,
  "Accesorii Spa": 3,
  "Accesorii pentru saune umede": 3,
  "Accesorii confort": 2,
};
const DEFAULT_NULL = 2;

// --- Supabase: lista produselor fara greutate pe categorii ---
const rows = await sql`
  SELECT p.id, p.sku, c.name AS cat
  FROM products p LEFT JOIN categories c ON c.id = p.category_id
  WHERE p.weight IS NULL AND p.is_active = 1`;

const toUpdate = [];
for (const r of rows) {
  const w = (r.cat && DEFAULTS[r.cat]) ?? DEFAULT_NULL;
  toUpdate.push({ id: r.id, sku: r.sku, weight: w });
}
console.log(`${rows.length} produse fara greutate, ${toUpdate.length} de actualizat`);

// batch update
const byWeight = new Map();
for (const t of toUpdate) {
  if (!byWeight.has(t.weight)) byWeight.set(t.weight, []);
  byWeight.get(t.weight).push(t.id);
}
for (const [w, ids] of byWeight) {
  await sql`UPDATE products SET weight = ${w} WHERE id = ANY(${ids})`;
}
console.log(`Supabase: ${toUpdate.length} actualizate`);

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

const weightBySku = new Map(toUpdate.map((t) => [t.sku, t.weight]));
const payloadBySku = {};
let page = 1;
for (;;) {
  const res = await api(`/produse/?limit=100&page=${page}&depth=0`, { token });
  for (const d of res.docs ?? []) if (d.sku) payloadBySku[d.sku] = { id: d.id, greutate: d.greutate };
  if (!res.hasNextPage) break;
  page++;
}
let pOk = 0;
for (const [sku, { id, greutate }] of Object.entries(payloadBySku)) {
  const w = weightBySku.get(sku);
  if (w == null || greutate != null) continue;
  await api(`/produse/${id}`, { method: "PATCH", token, body: { greutate: w } });
  pOk++;
}
console.log(`Payload: ${pOk} actualizate`);

const left = await sql`SELECT count(*)::int c FROM products WHERE weight IS NULL`;
console.log(`Ramase fara greutate: ${left[0].c}`);
await sql.end();
