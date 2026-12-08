import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/products";
import { pretVechi } from "@/lib/pret";
import { AddToCartButton } from "@/components/AddToCartButton";

function fmtPrice(v: number | null | undefined) {
  if (v == null) return "—";
  return new Intl.NumberFormat("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);
}

export function ProductTile({ product, index }: { product: Product; index?: number }) {
  const img = product.image_url;
  const inStock = product.in_stock === 1;
  const onSale = product.sale_price != null && product.sale_price < product.price;
  const pretCurent = onSale ? (product.sale_price as number) : product.price;
  const pretComparat = onSale ? product.price : pretVechi(product.price);
  const discount = Math.round(((pretComparat - pretCurent) / pretComparat) * 100);
  const esteRola = product.pack_unit === "rola" && product.pack_m2;

  return (
    <div className="tile tile-hover group flex flex-col overflow-hidden rounded-xl">
      <Link
        href={product.legacy_path ?? `/produse/${product.slug}`}
        className="flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="relative aspect-square bg-water-50 overflow-hidden">
          {img ? (
            <Image
              src={img}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-xs text-slate/40">Fără imagine</div>
          )}
          {!inStock && (
            <span className="absolute top-2 left-2 bg-ink/80 text-white text-[10px] font-cta font-medium uppercase tracking-wider px-2 py-1">
              Stoc epuizat
            </span>
          )}
          {discount > 0 && inStock && (
            <span className="absolute top-2 right-2 rounded-full bg-sale px-2 py-1 text-[10px] font-cta font-bold text-white shadow-sm">
              -{discount}%
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col px-4 pt-3">
          {/* brand + sku */}
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-sm font-semibold text-primary-deep">
              {product.brand_name ?? ""}
            </span>
            <span className="text-[13px] text-slate/50 shrink-0">{product.sku}</span>
          </div>

          {/* titlu */}
          <h3 className="mt-1.5 font-display text-[15px] font-bold leading-snug text-ink line-clamp-2 min-h-[2.6em]">
            {product.name}
          </h3>

          {/* pret — impins la baza ca butoanele sa stea pe aceeasi linie */}
          <div className="mt-auto pt-3 flex items-baseline gap-2 flex-wrap">
            {esteRola ? (
              <>
                <span className="font-display text-[22px] font-extrabold text-primary-deep leading-none">
                  {fmtPrice(pretCurent)} RON
                </span>
                <span className="text-[11px] text-slate">/m²</span>
                <span className="text-sm text-slate/70 line-through">{fmtPrice(pretComparat)} RON</span>
                <span className="w-full text-[11px] text-slate">
                  1 rolă ({product.pack_m2} m²): {fmtPrice(pretCurent * Number(product.pack_m2))} RON
                </span>
              </>
            ) : (
              <>
                <span className={`font-display text-[22px] font-extrabold leading-none ${onSale ? "text-sale" : "text-primary-deep"}`}>
                  {fmtPrice(pretCurent)} RON
                </span>
                <span className="text-sm text-slate/70 line-through">{fmtPrice(pretComparat)} RON</span>
              </>
            )}
          </div>

          {/* stoc */}
          <div className="mt-1.5 flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${inStock ? "bg-success" : "bg-slate/40"}`} />
            <span className={`text-sm font-medium ${inStock ? "text-success" : "text-slate/60"}`}>
              {inStock ? "În stoc" : "La comandă"}
            </span>
          </div>
        </div>
      </Link>

      {/* buton cos — in afara link-ului */}
      <div className="px-4 pb-4 pt-3">
        <AddToCartButton
          className="w-full justify-center !px-3 !py-2.5 !text-xs sm:!py-3 sm:!text-[13px] whitespace-nowrap gap-1.5 [&_svg]:!w-4 [&_svg]:!h-4"
          disabled={!inStock}
          product={{
            id: product.id,
            sku: product.sku,
            name: product.name,
            price: pretCurent,
            image: product.image_url,
            slug: product.slug,
            weight: product.weight,
            categoryId: product.category_id,
            packUnit: product.pack_unit,
            packM2: product.pack_m2,
          }}
        />
      </div>
    </div>
  );
}
