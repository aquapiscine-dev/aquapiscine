// Import produse lipsa de pe aquapiscine.ro (vechiul site) in tabela products.
// Foloseste datele extrase in /tmp/old-products.json (scrape deja facut).
// Usage: node scripts/import-legacy-products.mjs <db-url>
import postgres from "postgres";
import fs from "node:fs";

const DB_URL = process.argv[2];
if (!DB_URL) { console.error("Usage: node scripts/import-legacy-products.mjs <db-url>"); process.exit(1); }

const products = JSON.parse(fs.readFileSync("/tmp/old-products.json", "utf8"));

// Produse deja existente la noi (se sar peste ele)
const SKIP = new Set([
  "tablete-sare-25-kg",
  "floculant-plus-kloer-pentru-apa-piscina-5-l",
  "floculant-plus-kloer-pentru-apa-piscina-20l",
  "solutie-iernare-piscina-winter-protect-kloer-pentru-apa-piscina-5-l",
  "algicid-lichid-kloer-pentru-apa-piscina-5l",
  "corector-ph-minus-lichid-forte-9-20l",
  "corector-ph-plus-lichid-20l",
  "clor-soc-granule-pentru-piscina-kloer-5-kg",
  "clor-soc-granule-pentru-piscina-kloer-25kg",
  "clor-lichid-25-kg",
  "clor-lent-tablete-200g-qp-5-kg",
  "clor-lent-tablete-200g-qp-25-kg",
  "clor-soc-pastile-qp-5-kg",
  "clor-soc-pastile-qp-25-kg",
  "clor-multifunctii-3-efecte-tablete-qp-5-kg",
  "clor-multifunctii-3-efecte-tablete-qp-25-kg",
  "alboral-tablete-10-functii-5-kg",
  "pachet-solutii-iernare-piscina-winter-protect-clor-granule-anticalcar-15-kg-kloer",
  "anticalcar-lichid-pentru-apa-piscina-calcar-prevent-5l",
  "ph-minus-solid-25-kg",
]);

const BRAND_MAP = {
  "GEHO": "GEHO",
  "Bayrol": "BAYROL",
  "AquaPiscine": "AQUAPISCINE",
  "AstralPool": "AstralPool",
  "Quimicamp": "QUIMICAMP",
  "Kloer": "Kloer",
};

function slugify(s) {
  return s.toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseWeight(w) {
  const m = String(w ?? "").match(/(\d+(?:[.,]\d+)?)/);
  return m ? parseFloat(m[1].replace(",", ".")) : null;
}

const sql = postgres(DB_URL, { ssl: /localhost|127\.0\.0\.1/.test(DB_URL) ? false : "require", max: 2 });

// branduri existente
const existingBrands = await sql`SELECT id, name, slug FROM brands`;
const brandByName = new Map(existingBrands.map((b) => [b.name.toLowerCase(), b]));
let nextBrandId = Math.max(...existingBrands.map((b) => b.id)) + 1;
let nextProductId = Number((await sql`SELECT max(id) AS m FROM products`)[0].m) + 1;

async function getBrandId(name) {
  if (!name) return null;
  const mapped = BRAND_MAP[name] ?? name;
  const found = brandByName.get(mapped.toLowerCase());
  if (found) return found.id;
  const slug = slugify(mapped);
  const [row] = await sql`INSERT INTO brands (id, name, slug) VALUES (${nextBrandId++}, ${mapped}, ${slug}) RETURNING id, name, slug`;
  brandByName.set(mapped.toLowerCase(), row);
  console.log("  + brand nou:", mapped);
  return row.id;
}

// slug-uri existente
const existingSlugs = new Set((await sql`SELECT slug FROM products`).map((r) => r.slug));
const existingLegacy = new Set(
  (await sql`SELECT legacy_path FROM products WHERE legacy_path IS NOT NULL AND legacy_path <> ''`).map((r) => r.legacy_path)
);
const existingSkus = new Set(
  (await sql`SELECT sku FROM products WHERE sku IS NOT NULL AND sku <> ''`).map((r) => r.sku)
);

const toImport = products.filter((p) => !SKIP.has(p.slug));
console.log(`De importat: ${toImport.length} (din ${products.length} extrase, ${products.length - toImport.length} existente)`);

let inserted = 0, skippedDup = 0;
for (const p of toImport) {
  const legacyPath = "/" + new URL(p.url).pathname.replace(/\/+$/, "");
  const legacySlug = p.slug;
  if (existingLegacy.has(legacyPath)) { console.log("  = skip legacy duplicat:", p.slug); skippedDup++; continue; }

  let slug = slugify(p.title || p.slug);
  if (!slug) slug = p.slug;
  if (existingSlugs.has(slug)) slug = `${slug}-vechi`;

  let sku = (p.sku || "").trim();
  if (sku && existingSkus.has(sku)) sku = `${sku}-V`;

  const images = (p.images || []).filter(Boolean);
  const brandId = await getBrandId(p.brand);

  await sql`
    INSERT INTO products (
      id, sku, name, slug, price, sale_price, stock, in_stock, weight,
      brand_id, category_id, image_url, images, description, short_description,
      availability, is_active, source, source_updated, legacy_path, legacy_slug
    ) VALUES (
      ${nextProductId++}, ${sku || null}, ${p.title || p.slug}, ${slug}, ${parseFloat(p.price) || 0}, NULL,
      0, 1, ${parseWeight(p.weight)},
      ${brandId}, 154, ${images[0] ?? null}, ${JSON.stringify(images)},
      ${p.desc_html || null}, ${p.short || null},
      'in stock', 1, 'legacy-import', NOW(), ${legacyPath}, ${legacySlug}
    )`;
  existingSlugs.add(slug);
  existingLegacy.add(legacyPath);
  if (sku) existingSkus.add(sku);
  inserted++;
  console.log(`  + ${p.title.slice(0, 60).padEnd(62)} | ${p.price} lei | img:${images.length} | brand:${p.brand || '-'}`);
}

console.log(`\nGata: ${inserted} inserate, ${skippedDup} duplicate sarite.`);
await sql.end();
