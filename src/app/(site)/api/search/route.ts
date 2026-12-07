import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";

// GET /api/search?q=... — autocomplete sugestii produse
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get("q") ?? "").trim();
    if (q.length < 2) return NextResponse.json({ ok: true, products: [] });

    const sql = getSql();
    // Cautare simpla pe nume — fara JOIN pe categories (mai rapid)
    const products = await sql`
      SELECT p.id, p.name, p.slug, p.price, p.sale_price, p.image_url, p.pack_unit, p.pack_m2
      FROM products p
      WHERE p.is_active = 1 AND p.in_stock = 1
        AND p.name ILIKE ${"%" + q + "%"}
      ORDER BY CASE WHEN p.name ILIKE ${q + "%"} THEN 0 ELSE 1 END, p.id
      LIMIT 6
    `;

    return NextResponse.json({ ok: true, products });
  } catch (e) {
    console.error("[search]", e);
    return NextResponse.json({ ok: false, products: [] }, { status: 500 });
  }
}
