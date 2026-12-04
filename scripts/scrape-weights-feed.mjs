// Scrapeaza greutatea produselor din specificatiile totalwater.ro
// Input: /tmp/feed_urls.json (sku->url), produse fara weight din Supabase
// Output: /tmp/product_weights2.json { sku: { weight, sursa, raw } }
import fs from "fs";
import postgres from "postgres";

const env = fs.readFileSync(".env.local", "utf8");
const DB_URL = env.match(/DATABASE_URL=["']?([^"'\n]+)/)[1].trim();
const feedUrls = JSON.parse(fs.readFileSync("/tmp/feed_urls.json", "utf8"));
const sql = postgres(DB_URL, { ssl: "require", max: 2 });

const products = await sql`SELECT id, sku, name FROM products WHERE weight IS NULL AND is_active = 1`;
console.log(`${products.length} produse fara greutate`);

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

function extractWeight(html, name) {
  // toate aparitiile "greutate <eticheta>?: X kg"
  const re = /greutate\s*([a-zA-ZăâîșțĂÂÎȘȚ ]{0,20}?)\s*:?\s*(\d+(?:[.,]\d+)?)\s*kg/gi;
  const found = [];
  let m;
  while ((m = re.exec(html)) !== null) {
    const label = (m[1] || "").trim().toLowerCase();
    const val = parseFloat(m[2].replace(",", "."));
    if (val > 0 && val < 5000) found.push({ label, val });
  }
  if (found.length) {
    const boxed = found.filter((f) => /cutie|ambalaj|transport|pachet|colet/i.test(f.label));
    const pool = boxed.length ? boxed : found;
    const best = pool.reduce((a, b) => (b.val > a.val ? b : a));
    return { weight: Math.round(best.val * 10) / 10, sursa: boxed.length ? "spec-cutie" : "spec", raw: best.label };
  }
  // fallback: "X kg" in nume (ex: "Hidroizolatie 35 kg")
  const nm = name.match(/(\d+(?:[.,]\d+)?)\s*kg\b/i);
  if (nm) {
    const v = parseFloat(nm[1].replace(",", "."));
    if (v > 0 && v < 5000) return { weight: Math.round(v * 10) / 10, sursa: "nume", raw: nm[0] };
  }
  return null;
}

const results = {};
const queue = [...products];
const CONC = 6;
let done = 0, ok = 0;

async function worker() {
  while (queue.length) {
    const p = queue.shift();
    const url = feedUrls[p.sku];
    if (!url) { done++; continue; }
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(25000) });
      if (!res.ok) { done++; continue; }
      const html = await res.text();
      const w = extractWeight(html, p.name);
      if (w) { results[p.sku] = { ...w, id: p.id, name: p.name }; ok++; }
    } catch { /* skip */ }
    done++;
    if (done % 50 === 0) console.log(`${done}/${products.length} (gasite: ${ok})`);
  }
}
await Promise.all(Array.from({ length: CONC }, worker));

fs.writeFileSync("/tmp/product_weights2.json", JSON.stringify(results, null, 1));
const bySursa = {};
for (const r of Object.values(results)) bySursa[r.sursa] = (bySursa[r.sursa] || 0) + 1;
console.log(`GATA: ${done} procesate, ${ok} cu greutate`, bySursa);
await sql.end();
