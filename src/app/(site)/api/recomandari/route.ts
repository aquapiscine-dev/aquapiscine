import { NextResponse } from "next/server";
import { recomandariProduse } from "@/lib/products";

// GET /api/recomandari?cats=1,2&ids=10,11
// Returneaza produse din alte categorii decat cele din cos.
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const parse = (v: string | null) =>
      (v ?? "").split(",").map((s) => parseInt(s.trim(), 10)).filter((n) => Number.isFinite(n));
    const products = await recomandariProduse(parse(searchParams.get("cats")), parse(searchParams.get("ids")), 12);
    return NextResponse.json({ ok: true, products });
  } catch (e) {
    console.error("[recomandari]", e);
    return NextResponse.json({ ok: false, error: "Eroare la recomandări." }, { status: 500 });
  }
}
