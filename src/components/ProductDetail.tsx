import Link from "next/link";
import sanitizeHtml from "sanitize-html";
import { queryProducts, type Product } from "@/lib/products";
import { ProductTile } from "@/components/ProductTile";
import { AddToCartButton } from "@/components/AddToCartButton";
import { Waterline } from "@/components/Waterline";
import { pretVechi } from "@/lib/pret";

export async function ProductDetail({ product }: { product: Product }) {
  const images = safeJsonArray(product.images);
  const allImages = images.length ? images : product.image_url ? [product.image_url] : [];
  const price = product.sale_price ?? product.price;
  const inStock = product.in_stock === 1;
  const isRola = product.pack_unit === "rola" && !!product.pack_m2 && product.pack_m2 > 0;
  const packM2 = isRola ? Number(product.pack_m2) : 0;

  const { products: related } = await queryProducts({
    category: product.category_slug ?? undefined,
    perPage: 5,
  });
  const relatedFiltered = related.filter((r) => r.id !== product.id).slice(0, 4);

  const cleanDescription = product.description
    ? sanitizeHtml(toHtmlDescription(product.description), {
        allowedTags: [
          "p", "br", "strong", "b", "em", "i", "u", "ul", "ol", "li",
          "h2", "h3", "h4", "a", "table", "thead", "tbody", "tr", "td", "th",
          "img", "span", "div", "sub", "sup",
        ],
        allowedAttributes: {
          a: ["href", "target", "rel"],
          img: ["src", "alt", "width", "height"],
          td: ["colspan", "rowspan"],
          th: ["colspan", "rowspan"],
          table: ["class"],
          ul: ["class"],
        },
        allowedSchemes: ["http", "https", "mailto"],
      })
    : null;

  const specs = product.specs ?? [];
  const documents = product.documents ?? [];
  // carduri cu cifre mari — prioritate metricilor cheie, apoi orice spec cu valoare numerica+unitate
  const isNum = (s: { v: string }) => /^\d+([.,]\d+)?([–\-\/]\d+([.,]\d+)?)?\s*[a-zA-Zµ³%°/"'ħ²]+/.test(s.v);
  const statChips = [
    ...specs.filter((s) => /debit|putere|volum|presiune|capacitate|diametru|greutate/i.test(s.k) && isNum(s)),
    ...specs.filter((s) => !/debit|putere|volum|presiune|capacitate|diametru|greutate/i.test(s.k) && isNum(s)),
  ].slice(0, 4);

  return (
    <div className="depth-bg min-h-screen">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-8">
        <nav className="font-cta text-xs text-slate mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-primary-deep">Acasă</Link>
          <span className="mx-2">/</span>
          <Link href="/produse" className="hover:text-primary-deep">Produse</Link>
          {product.category_slug && (
            <>
              <span className="mx-2">/</span>
              <Link href={`/produse?category=${product.category_slug}`} className="hover:text-primary-deep">
                {product.category_name}
              </Link>
            </>
          )}
        </nav>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Galerie */}
          <div>
            <div className="tile aspect-square relative bg-white overflow-hidden">
              {allImages[0] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={allImages[0]}
                  alt={product.name}
                  className="absolute inset-0 h-full w-full object-contain p-6"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-sm text-slate/40">Fără imagine</div>
              )}
            </div>
            {allImages.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-2">
                {allImages.slice(0, 8).map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={i}
                    src={src}
                    alt={`${product.name} — imagine ${i + 1}`}
                    className="tile aspect-square w-full object-contain bg-white p-2"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Informații */}
          <div>
            <div className="tile-legend">
              Nr. {String(product.id).padStart(4, "0")}
              {product.brand_name ? ` · ${product.brand_name}` : ""}
              {product.sku ? ` · SKU ${product.sku}` : ""}
            </div>

            <h1 className="font-display mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-tight">
              {product.name}
            </h1>

            {isRola ? (
              <div className="mt-5">
                <div className="flex items-baseline gap-2">
                  <span className="font-cta text-4xl font-bold text-ink">
                    {fmt(price)} <span className="text-lg font-medium text-slate">RON</span>
                  </span>
                  <span className="font-cta text-sm text-slate">/ m² cu TVA</span>
                  {product.sale_price != null && product.sale_price < product.price ? (
                    <span className="font-cta text-sm text-slate line-through">{fmt(product.price)} RON/m²</span>
                  ) : (
                    <span className="font-cta text-sm text-slate line-through">{fmt(pretVechi(price))} RON/m²</span>
                  )}
                </div>
                <div className="mt-2 font-cta text-sm text-ink">
                  1 rolă ({packM2} m²) = <span className="font-bold">{fmt(price * packM2)} RON</span>
                </div>
              </div>
            ) : (
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-cta text-4xl font-bold text-ink">
                  {fmt(price)} <span className="text-lg font-medium text-slate">RON</span>
                </span>
                {product.sale_price != null && product.sale_price < product.price ? (
                  <span className="font-cta text-lg text-slate line-through">{fmt(product.price)} RON</span>
                ) : (
                  <span className="font-cta text-lg text-slate line-through">{fmt(pretVechi(product.price))} RON</span>
                )}
              </div>
            )}

            <div className="mt-3 flex items-center gap-4 font-cta text-sm">
              <span className={inStock ? "text-success font-medium" : "text-slate"}>
                {inStock ? "În stoc" : "La comandă"}
              </span>
              {product.availability && (
                <span className="text-slate/70 text-xs">{product.availability}</span>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <AddToCartButton
                product={{
                  id: product.id,
                  sku: product.sku,
                  name: product.name,
                  price,
                  image: allImages[0] ?? null,
                  slug: product.slug,
                  weight: product.weight ?? null,
                  categoryId: product.category_id ?? null,
                  packUnit: product.pack_unit,
                  packM2: product.pack_m2,
                }}
                disabled={!inStock}
              />
              <a
                href={`https://wa.me/40772286246?text=${encodeURIComponent(`Bună, doresc să comand: ${product.name}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold text-white transition-colors hover:brightness-95"
                style={{ backgroundColor: "#25D366" }}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Comandă prin WhatsApp
              </a>
            </div>

            {product.short_description && (
              <p className="mt-6 text-sm text-slate leading-relaxed">{product.short_description}</p>
            )}

            <div className="mt-6 grid grid-cols-2 gap-px bg-grout border border-grout text-sm">
              <div className="bg-white p-3">
                <div className="tile-legend">Producător</div>
                <div className="mt-1 font-medium text-ink">{product.brand_name ?? "—"}</div>
              </div>
              <div className="bg-white p-3">
                <div className="tile-legend">Categorie</div>
                <div className="mt-1 font-medium text-ink">{product.category_name ?? "—"}</div>
              </div>
              <div className="bg-white p-3">
                <div className="tile-legend">SKU</div>
                <div className="mt-1 font-medium text-ink">{product.sku}</div>
              </div>
              <div className="bg-white p-3">
                <div className="tile-legend">Stoc</div>
                <div className="mt-1 font-medium text-ink">
                  {inStock ? (product.stock > 0 ? `${product.stock} buc.` : "Disponibil") : "La comandă"}
                </div>
              </div>
            </div>

            <p className="mt-4 font-cta text-[11px] text-slate/60">
              Sursa: feed partener · actualizat {product.source_updated?.slice(0, 10) ?? "—"}
            </p>

            {/* Ridicare / Plată / Transport + Sună-ne */}
            <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-grout bg-grout">
              <div className="bg-white p-4">
                <div className="flex items-center gap-2.5">
                  <svg className="h-5 w-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 9l1.5-5h15L21 9M3 9v11a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V9M3 9h18M9 21v-7h6v7" />
                  </svg>
                  <span className="font-cta text-sm font-bold text-ink">Ridicare personală</span>
                </div>
                <p className="mt-1.5 text-sm text-slate">
                  Poți ridica comanda din magazin.{" "}
                  <a
                    href="https://www.google.com/maps/place/TOTALWATER/@44.4091631,26.1530087,14z/data=!4m6!3m5!1s0x40b1ff99935a9eab:0xcad74e51e6444456!8m2!3d44.4095852!4d26.1510387!16s%2Fg%2F11h2qtn4ld?entry=ttu&g_ep=EgoyMDI2MTAxOS4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary-deep hover:underline"
                  >
                    Vezi pe hartă
                  </a>
                </p>
              </div>
              <div className="bg-white p-4">
                <div className="flex items-center gap-2.5">
                  <svg className="h-5 w-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <path d="M2 10h20" />
                  </svg>
                  <span className="font-cta text-sm font-bold text-ink">Plata cu cardul</span>
                </div>
                <p className="mt-1.5 text-sm text-slate">Poți plăti online, cu cardul.</p>
              </div>
              <div className="bg-white p-4">
                <div className="flex items-center gap-2.5">
                  <svg className="h-5 w-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M1 8h13v9H1zM14 11h4l3 3v3h-7z" />
                    <circle cx="6" cy="19" r="2" />
                    <circle cx="17" cy="19" r="2" />
                  </svg>
                  <span className="font-cta text-sm font-bold text-ink">Transport produse</span>
                </div>
                <p className="mt-1.5 text-sm text-slate">În 24 h primești comanda la tine acasă.</p>
              </div>
            </div>
            <a
              href="tel:+40772286246"
              className="mt-3 flex items-center gap-4 rounded-2xl bg-water-50 px-5 py-4 transition-colors hover:bg-water-100"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <span>
                <span className="block text-sm text-slate">Nu ești sigur că e potrivit pentru tine?</span>
                <span className="block font-cta text-base font-bold text-ink">Sună-ne</span>
              </span>
            </a>
          </div>
        </div>

        {(cleanDescription || specs.length || documents.length) && (
          <>
            <nav className="sticky top-[72px] z-20 mt-10 -mx-4 px-4 py-2 bg-white/90 backdrop-blur border-b border-grout sm:mx-0 sm:px-0 sm:border-0">
              <ul className="flex gap-1 overflow-x-auto">
                {[
                  ["#descriere", "Descriere", 0],
                  ["#specificatii", "Specificații", specs.length],
                  ["#documente", "Manuale și documente", documents.length],
                ]
                  .filter(([id, , count]) => (id === "#descriere" ? !!cleanDescription : (count as number) > 0))
                  .map(([href, label, count]) => (
                    <li key={href as string}>
                      <a
                        href={href as string}
                        className="flex items-center gap-1.5 rounded-xl px-4 min-h-11 text-sm font-semibold text-navy hover:bg-water-50 hover:text-primary-deep transition-colors"
                      >
                        {label as string}
                        {(count as number) > 0 && (
                          <span className="rounded-full bg-grout px-1.5 text-xs font-bold tabular-nums text-slate">
                            {count as number}
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
              </ul>
            </nav>

            {statChips.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
                {statChips.map((s) => (
                  <div key={s.k} className="tile p-4 text-center">
                    <strong className="block font-display text-xl font-bold text-primary-deep">{s.v}</strong>
                    <span className="block text-xs text-slate mt-1">{s.k}</span>
                  </div>
                ))}
              </div>
            )}

            {cleanDescription && (
              <section id="descriere" className="mt-10 scroll-mt-28">
                <h2 className="font-display text-2xl font-bold tracking-tight text-ink mb-4">Descriere</h2>
                <div className="tile p-6 sm:p-8">
                  <div className="product-desc" dangerouslySetInnerHTML={{ __html: cleanDescription }} />
                </div>
              </section>
            )}

            {specs.length > 0 && (
              <section id="specificatii" className="mt-10 scroll-mt-28">
                <h2 className="font-display text-2xl font-bold tracking-tight text-ink mb-4">Specificații</h2>
                <div className="tile p-6 sm:p-8">
                  <table className="specs w-full border-collapse">
                    <tbody>
                      {specs.map((s) => (
                        <tr key={s.k}>
                          <th className="text-left font-semibold text-ink bg-water-50 border border-grout px-3 py-2 whitespace-nowrap">{s.k}</th>
                          <td className="border border-grout px-3 py-2">{s.v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {documents.length > 0 && (
              <section id="documente" className="mt-10 scroll-mt-28">
                <h2 className="font-display text-2xl font-bold tracking-tight text-ink mb-4">Manuale și documente</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {documents.map((d) => (
                    <li key={d.url}>
                      <a
                        href={d.url}
                        target="_blank"
                        rel="noopener"
                        className="tile flex items-center justify-between gap-3 p-4 hover:border-primary transition-colors"
                      >
                        <span className="font-semibold text-ink text-sm">{d.label}</span>
                        <span className="shrink-0 rounded-lg bg-primary px-3 py-1.5 text-xs font-bold text-white">Descarcă</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}

        {relatedFiltered.length > 0 && (
          <>
            <Waterline className="my-14" />
            <section>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink mb-6">
                Produse similare
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-grout border border-grout">
                {relatedFiltered.map((p, i) => (
                  <div key={p.id} className="bg-white">
                    <ProductTile product={p} index={i} />
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}

// Descrierile din feed sunt text plat (fara taguri, fara newline-uri).
// Le impartim in paragrafe la final de fraza, max ~600 caractere, ca sa nu fie pereti de text.
function toHtmlDescription(raw: string): string {
  if (/<[a-z][\s\S]*>/i.test(raw)) return raw; // deja HTML
  const sentences = raw
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+(?=[A-ZĂÂÎȘȚ])/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (sentences.length <= 1) return `<p>${escapeHtml(raw.trim())}</p>`;
  const paras: string[] = [];
  let cur = "";
  for (const s of sentences) {
    if (cur && cur.length + s.length > 600) {
      paras.push(`<p>${escapeHtml(cur)}</p>`);
      cur = s;
    } else {
      cur = cur ? `${cur} ${s}` : s;
    }
  }
  if (cur) paras.push(`<p>${escapeHtml(cur)}</p>`);
  return paras.join("\n");
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function safeJsonArray(raw: string): string[] {
  try {
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function fmt(v: number) {
  return new Intl.NumberFormat("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);
}
