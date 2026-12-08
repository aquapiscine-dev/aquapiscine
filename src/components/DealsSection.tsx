"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

type DealProduct = {
  id: number;
  sku: string;
  name: string;
  slug: string;
  price: number;
  sale_price: number | null;
  image_url: string | null;
  brand_name: string | null;
  category_name: string | null;
  stock: number;
};

const fmt = (n: number) =>
  `${n.toLocaleString("ro-RO", { minimumFractionDigits: 2 })} RON`;

function discountPct(price: number, sale: number) {
  return Math.round(((price - sale) / price) * 100);
}

export function DealsSection({ tabs }: { tabs: { label: string; slug?: string; minPrice?: number }[] }) {
  const [activeTab, setActiveTab] = useState(0);
  const [products, setProducts] = useState<DealProduct[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const tab = tabs[activeTab];
    const params = new URLSearchParams();
    if (tab.slug) params.set("category", tab.slug);
    if (tab.minPrice) params.set("minPrice", tab.minPrice.toString());
    fetch(`/api/deale?${params.toString()}`)
      .then((r) => r.json())
      .then((d) => setProducts(d.ok ? d.products ?? [] : []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [activeTab, tabs]);

  if (!loading && products.length === 0) return null;

  const featured = products[0];
  const grid = products.slice(1, 7);

  return (
    <section className="bg-white py-12 lg:py-16 border-t border-grout">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-ink">
            Oferte săptămânii
          </h2>
          <div className="flex flex-wrap gap-2">
            {tabs.map((t, i) => (
              <button
                key={t.label}
                onClick={() => setActiveTab(i)}
                className={`px-4 py-2 rounded-full text-sm font-cta font-medium transition-colors ${
                  i === activeTab
                    ? "bg-navy text-white"
                    : "bg-grout text-slate hover:bg-water-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-slate">Se încarcă ofertele…</div>
        ) : products.length === 0 ? null : (
          <div className="grid lg:grid-cols-[1fr_2fr] gap-6">
            {/* Featured deal — stânga */}
            {featured && (
              <Link
                href={`/produse/${featured.slug}`}
                className="group relative rounded-2xl overflow-hidden bg-water-50 border border-grout p-6 flex flex-col"
              >
                <div className="relative aspect-square bg-white rounded-xl overflow-hidden mb-4">
                  {featured.image_url && (
                    <Image
                      src={featured.image_url}
                      alt={featured.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, 100vw"
                      className="object-contain p-4"
                    />
                  )}
                  <span className="absolute top-3 left-3 bg-sale text-white text-xs font-cta font-bold px-3 py-1 rounded-full">
                    -{discountPct(featured.price, featured.sale_price!)}%
                  </span>
                </div>
                <div className="flex-1">
                  <div className="font-cta text-xs text-slate uppercase tracking-wider">
                    {featured.brand_name ?? "Produs"}
                  </div>
                  <h3 className="font-display text-lg font-bold mt-1 line-clamp-2 group-hover:text-primary-deep transition-colors">
                    {featured.name}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-3">
                    <span className="font-cta text-2xl font-extrabold text-ink">
                      {fmt(featured.sale_price!)}
                    </span>
                    <span className="font-cta text-sm text-slate line-through">
                      {fmt(featured.price)}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-slate">
                    În stoc: {featured.stock > 0 ? `${featured.stock} buc.` : "La comandă"}
                  </div>
                </div>
                <button className="mt-4 w-full bg-navy text-white font-cta text-sm font-semibold py-3 rounded-xl hover:bg-primary-dark transition-colors">
                  Adaugă în coș
                </button>
              </Link>
            )}

            {/* Grid deals — dreapta */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {(products.length > 1 ? grid : products).map((p) => (
                <Link
                  key={p.id}
                  href={`/produse/${p.slug}`}
                  className="group relative rounded-xl overflow-hidden bg-water-50 border border-grout p-4 flex flex-col"
                >
                  <div className="relative aspect-square bg-white rounded-lg overflow-hidden mb-3">
                    {p.image_url && (
                      <Image
                        src={p.image_url}
                        alt={p.name}
                        fill
                        sizes="(min-width: 1024px) 15vw, (min-width: 640px) 25vw, 50vw"
                        className="object-contain p-2"
                      />
                    )}
                    <span className="absolute top-2 left-2 bg-sale text-white text-[10px] font-cta font-bold px-2 py-0.5 rounded-full">
                      -{discountPct(p.price, p.sale_price!)}%
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-xs font-semibold line-clamp-2 group-hover:text-primary-deep transition-colors min-h-[2.5em]">
                      {p.name}
                    </h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-cta text-sm font-bold text-ink">
                        {fmt(p.sale_price!)}
                      </span>
                      <span className="font-cta text-[10px] text-slate line-through">
                        {fmt(p.price)}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
