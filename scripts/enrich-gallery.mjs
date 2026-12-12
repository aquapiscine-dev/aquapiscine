// Sincronizeaza imaginile produselor cu galeria de pe totalwater.ro — DOAR imaginile.
// Sursa: sitemap.xml (sectiunea image:image per <url> de produs) — paginile de produs
// nu trebuie accesate deloc. Descarca toate in public/uploads/products/<sku>/<n>.webp
// (sharp: max 900px, webp q82), sterge fisierele locale in plus, actualizeaza
// image_url + images. Poza principala din feed ramane prima.
// Usage: node scripts/enrich-gallery.mjs [--limit N] [--only SKU] [--dry]
import { parse } from "csv-parse/sync";
import postgres from "postgres";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const CSV_PATH = path.resolve("PRODUSE TOTAL WATER/feed instalator - feed instalator.csv (1).csv");
const LIMIT = process.argv.includes("--limit") ? Number(process.argv[process.argv.indexOf("--limit") + 1]) : 0;
const ONLY = process.argv.includes("--only") ? process.argv[process.argv.indexOf("--only") + 1] : null;
const DRY = process.argv.includes("--dry");

const env = fs.readFileSync(".env.local", "utf8");
const DB_URL = env.match(/DATABASE_URL="([^"]+)"/)[1];
const sql = postgres(DB_URL.replace(/:6543\//, ":5432/"), { max: 2, idle_timeout: 5 });
const IMG_DIR = path.resolve("public/uploads/products");
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36";

const slugify = (s) =>
  String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

// ---- sitemap: url produs -> [imagini in ordine] ----
// snapshot local (sitemap-ul live a fost regenerat fara imagini)
const smXml = fs.readFileSync(path.resolve("PRODUSE TOTAL WATER/totalwater-sitemap.xml"), "utf8");
const gallery = new Map(); // url -> [img urls]
for (const m of smXml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g)) {
  const imgs = [...m[2].matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map((x) => x[1]);
  if (imgs.length) gallery.set(m[1].replace(/\/$/, ""), imgs);
}
console.log(`sitemap: ${gallery.size} pagini cu imagini`);

const rows = parse(fs.readFileSync(CSV_PATH, "utf8"), { columns: true, bom: true, relax_quotes: true, relax_column_count: true });
const feed = new Map(); // sku -> {url, imageUrl}
for (const r of rows) {
  if (r.sku && r.productUrl) feed.set(String(r.sku).trim(), { url: r.productUrl.trim(), imageUrl: (r.imageUrl || "").trim() });
}

const prods = await sql`SELECT id, sku, slug, image_url, images, source FROM products WHERE is_active = 1`;
let todo = prods.filter((p) => p.sku && feed.has(String(p.sku).trim()));
if (ONLY) todo = todo.filter((p) => String(p.sku).trim() === ONLY);
if (LIMIT) todo = todo.slice(0, LIMIT);
console.log(`de procesat: ${todo.length} din ${prods.length}`);

let ok = 0, one = 0, multi = 0, fail = 0, nogal = 0, done = 0;
const queue = [...todo];
async function worker() {
  let p;
  while ((p = queue.shift())) {
    try {
      const f = feed.get(String(p.sku).trim());
      let urls = (gallery.get(f.url.replace(/\/$/, "")) || []).slice();
      if (f.imageUrl) {
        const i = urls.indexOf(f.imageUrl);
        if (i > 0) urls = [f.imageUrl, ...urls.filter((u) => u !== f.imageUrl)];
      }
      if (!urls.length) { nogal++; continue; }

      const dirName = slugify(p.sku);
      const dir = path.join(IMG_DIR, dirName);
      fs.mkdirSync(dir, { recursive: true });
      const local = [];
      for (let i = 0; i < urls.length; i++) {
        const dest = path.join(dir, `${i}.webp`);
        const ir = await fetch(urls[i], { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(30000) });
        if (!ir.ok) { console.log(`  ! img ${i} ${ir.status} pt ${p.sku}`); continue; }
        const buf = Buffer.from(await ir.arrayBuffer());
        await Promise.race([
          sharp(buf).rotate().resize({ width: 900, withoutEnlargement: true }).webp({ quality: 82 }).toFile(dest),
          new Promise((_, rej) => setTimeout(() => rej(new Error("sharp timeout")), 20000)),
        ]);
        local.push(`/uploads/products/${dirName}/${i}.webp`);
      }
      // aceleasi imagini, exact: sterge fisierele locale in plus
      for (const f of fs.readdirSync(dir)) {
        if (/^\d+\.webp$/.test(f) && Number(f.split(".")[0]) >= local.length) fs.unlinkSync(path.join(dir, f));
      }
      if (!local.length) { fail++; continue; }
      if (!DRY) await sql`UPDATE products SET image_url = ${local[0]}, images = ${JSON.stringify(local)} WHERE id = ${p.id}`;
      if (local.length > 1) multi++; else one++;
      ok++;
    } catch (e) {
      console.log(`  ! ${p.sku}: ${e.message}`); fail++;
    }
    if (++done % 100 === 0) console.log(`  ... ${done}/${todo.length}`);
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
console.log(`gata: ${ok} produse (${multi} cu galerie >1, ${one} cu 1 poza), ${nogal} fara galerie in sitemap, ${fail} esuate${DRY ? " [DRY]" : ""}`);
await sql.end();
