// Descarca imaginile produselor importate de pe aquapiscine.ro in
// public/uploads/products/<slug>/N.webp si actualizeaza image_url/images in DB.
// Usage: node scripts/download-legacy-images.mjs <db-url>
import postgres from "postgres";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const DB_URL = process.argv[2];
if (!DB_URL) { console.error("Usage: node scripts/download-legacy-images.mjs <db-url>"); process.exit(1); }

const OUT_DIR = path.resolve("public/uploads/products");
const sql = postgres(DB_URL, { ssl: /localhost|127\.0\.0\.1/.test(DB_URL) ? false : "require", max: 2 });

const rows = await sql`
  SELECT id, slug, image_url, images FROM products
  WHERE source = 'legacy-import' AND is_active = 1`;
console.log(`${rows.length} produse legacy de procesat`);

let ok = 0, fail = 0;
for (const p of rows) {
  let urls = [];
  try { urls = JSON.parse(p.images || "[]"); } catch { urls = []; }
  if (!urls.length && p.image_url?.startsWith("http")) urls = [p.image_url];
  urls = urls.filter((u) => typeof u === "string" && u.startsWith("http"));
  if (!urls.length) { console.log("  - fara imagini remote:", p.slug); continue; }

  const dir = path.join(OUT_DIR, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  const localPaths = [];

  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    const dest = path.join(dir, `${i}.webp`);
    try {
      if (!fs.existsSync(dest)) {
        const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(30000) });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = Buffer.from(await res.arrayBuffer());
        await sharp(buf).rotate().resize({ width: 900, withoutEnlargement: true }).webp({ quality: 82 }).toFile(dest);
      }
      localPaths.push(`/uploads/products/${p.slug}/${i}.webp`);
    } catch (e) {
      console.log(`  ! img ${i} esuata pt ${p.slug}: ${e.message}`);
      fail++;
    }
  }

  if (localPaths.length) {
    await sql`UPDATE products SET image_url = ${localPaths[0]}, images = ${JSON.stringify(localPaths)} WHERE id = ${p.id}`;
    ok++;
    console.log(`  + ${p.slug}: ${localPaths.length}/${urls.length} imagini locale`);
  }
}
console.log(`\nGata: ${ok} produse actualizate, ${fail} imagini esuate.`);
await sql.end();
