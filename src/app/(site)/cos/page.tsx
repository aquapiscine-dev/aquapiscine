"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getCart, saveCart, type CartProduct } from "@/components/AddToCartButton";
import { ProductTile } from "@/components/ProductTile";
import type { Product } from "@/lib/products";

const fmt = (n: number) =>
  `${n.toLocaleString("ro-RO", { minimumFractionDigits: 2 })} RON`;

export default function CosPage() {
  const [items, setItems] = useState<CartProduct[] | null>(null);
  const [recomandari, setRecomandari] = useState<Product[]>([]);

  useEffect(() => {
    setItems(getCart());
    const onUpdate = () => setItems(getCart());
    window.addEventListener("cart:updated", onUpdate);
    return () => window.removeEventListener("cart:updated", onUpdate);
  }, []);

  useEffect(() => {
    if (!items || items.length === 0) {
      setRecomandari([]);
      return;
    }
    const cats = [...new Set(items.map((i) => i.categoryId).filter((c): c is number => typeof c === "number" && c > 0))];
    const ids = items.map((i) => i.id);
    const params = new URLSearchParams();
    if (cats.length) params.set("cats", cats.join(","));
    params.set("ids", ids.join(","));
    fetch(`/api/recomandari?${params}`)
      .then((r) => r.json())
      .then((d) => setRecomandari(d.ok ? d.products ?? [] : []))
      .catch(() => setRecomandari([]));
  }, [items]);

  function setQty(id: number, qty: number) {
    const next = getCart()
      .map((i) => (i.id === id ? { ...i, qty } : i))
      .filter((i) => (i.qty ?? 1) > 0);
    saveCart(next);
  }

  if (items === null) {
    return <div className="mx-auto max-w-[1600px] px-4 py-20 text-center text-slate">Se încarcă…</div>;
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-[1600px] px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-ink">Coșul tău este gol</h1>
        <p className="mt-3 text-slate">Adaugă produse din catalog pentru a continua.</p>
        <Link href="/produse" className="btn-pill btn-primary mt-8 inline-flex px-8 py-3.5 text-sm">
          Vezi produsele
        </Link>
      </div>
    );
  }

  const count = items.reduce((s, i) => s + (i.qty ?? 1), 0);
  const total = items.reduce((s, i) => s + i.price * (i.qty ?? 1), 0);

  return (
    <div className="depth-bg min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink">Coșul tău</h1>
        <p className="font-cta text-sm text-slate mt-1">
          {count} {count === 1 ? "produs" : "produse"}
        </p>

        {/* Desktop table */}
        <div className="mt-8 hidden md:block">
          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 border-b border-grout pb-3 font-cta text-xs uppercase tracking-wide text-slate">
            <span>Produs</span>
            <span className="w-28 text-center">Cantitate</span>
            <span className="w-32 text-right">Preț</span>
            <span className="w-36 text-right">Total</span>
          </div>
          <div className="divide-y divide-grout">
            {items.map((item) => {
              const qty = item.qty ?? 1;
              return (
                <div key={item.id} className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-4 py-4">
                  <div className="flex min-w-0 items-center gap-4">
                    <Link href={item.slug ? `/produse/${item.slug}` : "/produse"} className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-grout bg-water-50 relative">
                      {item.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.image} alt={item.name} className="absolute inset-0 h-full w-full object-contain p-2" />
                      ) : null}
                    </Link>
                    <div className="min-w-0">
                      <Link href={`/produse/${item.slug}`} className="font-display text-sm font-semibold text-ink hover:text-primary-deep line-clamp-2">
                        {item.name}
                      </Link>
                      <div className="mt-1 font-cta text-xs text-slate">SKU {item.sku}</div>
                      <div className="mt-1 font-cta text-sm font-bold text-ink md:hidden">
                        {fmt(item.price * qty)}
                      </div>
                    </div>
                  </div>
                  <div className="flex w-28 items-center justify-center gap-1">
                    <button
                      type="button"
                      onClick={() => setQty(item.id, qty - 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-grout text-slate hover:border-primary hover:text-primary-deep"
                      aria-label="Scade cantitatea"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-cta text-sm font-semibold">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty(item.id, qty + 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-grout text-slate hover:border-primary hover:text-primary-deep"
                      aria-label="Crește cantitatea"
                    >
                      +
                    </button>
                  </div>
                  <div className="w-32 text-right font-cta text-sm text-slate">
                    {fmt(item.price)}
                    <span className="hidden text-xs"> /{item.packUnit === "rola" ? "rolă" : "buc"}</span>
                  </div>
                  <div className="flex w-36 flex-col items-end gap-1">
                    <span className="font-cta text-sm font-bold text-ink whitespace-nowrap">
                      {fmt(item.price * qty)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty(item.id, 0)}
                      className="font-cta text-xs text-slate hover:text-sale"
                      aria-label={`Șterge ${item.name}`}
                    >
                      Șterge
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile cards */}
        <div className="mt-8 space-y-3 md:hidden">
          {items.map((item) => {
            const qty = item.qty ?? 1;
            return (
              <div key={item.id} className="tile flex gap-4 p-4">
                <Link href={`/produse/${item.slug}`} className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-grout bg-water-50 relative">
                  {item.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.image} alt={item.name} className="absolute inset-0 h-full w-full object-contain p-2" />
                  ) : null}
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <Link href={`/produse/${item.slug}`} className="font-display text-sm font-semibold text-ink line-clamp-2">
                    {item.name}
                  </Link>
                  <div className="mt-1 font-cta text-xs text-slate">{fmt(item.price)} /{item.packUnit === "rola" ? "rolă" : "buc"}</div>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <div className="flex items-center gap-1">
                      <button type="button" onClick={() => setQty(item.id, qty - 1)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-grout text-slate">−</button>
                      <span className="w-8 text-center font-cta text-sm font-semibold">{qty}</span>
                      <button type="button" onClick={() => setQty(item.id, qty + 1)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-grout text-slate">+</button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-cta text-sm font-bold text-ink">{fmt(item.price * qty)}</span>
                      <button type="button" onClick={() => setQty(item.id, 0)} className="font-cta text-xs text-slate hover:text-sale">Șterge</button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="font-cta text-sm text-slate">
            Total ({count} {count === 1 ? "produs" : "produse"}):{" "}
            <span className="text-2xl font-bold text-ink">{fmt(total)}</span>
          </div>
          <Link href="/checkout" className="btn-pill btn-primary px-10 py-4 text-sm">
            Continuă la comandă
          </Link>
        </div>

        {recomandari.length > 0 && (
          <section className="mt-24 pb-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">Poate te interesează și:</h2>
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-grout border border-grout">
              {recomandari.map((p, i) => (
                <div key={p.id} className="bg-white">
                  <ProductTile product={p} index={i} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
