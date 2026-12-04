import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";

// GET /api/deale?category=slug&minPrice=X
// Returneaza produse cu oferta (sale_price < price) din categoria data sau cu pret >= minPrice
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const categorySlug = searchParams.get("category") ?? "";
    const minPriceParam = searchParams.get("minPrice");
    const minPrice = minPriceParam ? parseInt(minPriceParam, 10) : null;

    const sql = getSql();
    const products = await sql`
      SELECT p.id, p.sku, p.name, p.slug, p.price, p.sale_price, p.stock, p.in_stock,
             p.image_url, p.images, p.description, p.short_description, p.weight,
             b.name AS brand_name, b.slug AS brand_slug,
             c.name AS category_name, c.slug AS category_slug
      FROM products p
      LEFT JOIN brands b ON b.id = p.brand_id
      LEFT JOIN categories c ON c.id = p.category_id
      WHERE p.is_active = 1 AND p.in_stock = 1
        AND p.sale_price IS NOT NULL AND p.sale_price < p.price
        ${categorySlug ? sql`AND (c.slug = ${categorySlug} OR c.parent_id IN (SELECT id FROM categories WHERE slug = ${categorySlug}))` : sql``}
        ${minPrice ? sql`AND p.price >= ${minPrice}` : sql``}
      ORDER BY ((p.price - p.sale_price)::numeric / p.price) DESC, p.id DESC
      LIMIT 12
    `;

    return NextResponse.json({ ok: true, products });
  } catch (e) {
    console.error("[deale]", e);
    return NextResponse.json({ ok: false, error: "Eroare la încărcarea ofertelor." }, { status: 500 });
  }
}
