import Link from "next/link";
import Image from "next/image";
import { queryProductsFresh, getCategoryTree, getSubtreeIdsForSlugs } from "@/lib/products";
import { ProductTile } from "@/components/ProductTile";
import { HeroCategoryNav } from "@/components/HeroCategoryNav";
import { HeroSlider } from "@/components/HeroSlider";
import { DealsSection } from "@/components/DealsSection";
import { CategoryCarousel } from "@/components/CategoryCarousel";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let categories: Awaited<ReturnType<typeof getCategoryTree>> = [];
  let pompe: Awaited<ReturnType<typeof queryProductsFresh>>["products"] = [];
  let aspiratoare: typeof pompe = [];
  let prelate: typeof pompe = [];
  let kituri: typeof pompe = [];
  let solutii: typeof pompe = [];
  if (process.env.NEXT_PHASE !== "phase-production-build") {
  try {
    categories = await getCategoryTree();
    const subtree = await getSubtreeIdsForSlugs([
      "aspiratoare-automate",
      "pompe-piscina",
      "prelate-si-derulatoare",
      "kituri-filtrare",
    ]);
    [{ products: pompe }, { products: aspiratoare }, { products: prelate }, { products: kituri }, { products: solutii }] =
      await Promise.all([
        queryProductsFresh({ categoryIds: subtree["pompe-piscina"], perPage: 12, sort: "random", skipCount: true }),
        queryProductsFresh({ categoryIds: subtree["aspiratoare-automate"], perPage: 12, sort: "random", skipCount: true }),
        queryProductsFresh({ categoryIds: subtree["prelate-si-derulatoare"], perPage: 12, sort: "random", skipCount: true }),
        queryProductsFresh({ categoryIds: subtree["kituri-filtrare"], perPage: 12, sort: "random", skipCount: true }),
        queryProductsFresh({ categoryIds: [154], perPage: 12, sort: "random", skipCount: true }),
      ]);
  } catch (e) {
    console.error("[homepage] DB indisponibil la build/runtime:", e);
  }
  }

  return (
    <>
      {/* HERO — sidebar categorii stânga + banner dreapta */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <div className="grid lg:grid-cols-[280px_1fr] gap-6">
            {/* Sidebar categorii — stânga */}
            <aside className="border border-grout rounded-xl bg-white h-fit">
              <div className="px-4 py-3 border-b border-grout bg-water-50 rounded-t-xl">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                  Categorii
                </h2>
              </div>
              <HeroCategoryNav categories={categories.slice(0, 10)} />
            </aside>

            {/* Slider hero — dreapta (clipuri video proprii) */}
            <HeroSlider
              slides={[
                {
                  img: "/uploads/bannere/pool1.webp",
                  video: "/uploads/bannere/pool1.mp4",
                  alt: "Piscină în curte privată",
                  href: "/produse",
                  cta: "Vezi catalogul",
                  ms: 10000,
                  title: "Piscina ta. Povestea verii.",
                  subtitle: "Echipamente profesionale pentru fiecare piscină",
                },
                {
                  img: "/uploads/bannere/pool2.webp",
                  video: "/uploads/bannere/pool2.mp4",
                  alt: "Înot în piscină",
                  href: "/categorie-produs/filtrare-piscina/",
                  cta: "Filtrare și pompe",
                  ms: 15000,
                  title: "Apă impecabilă. Fără efort.",
                  subtitle: "Sisteme de filtrare și pompe de ultimă generație",
                },
                {
                  img: "/uploads/bannere/pool3.webp",
                  video: "/uploads/bannere/pool3.mp4",
                  alt: "Apa limpede în piscină",
                  href: "/categorie-produs/curatare-piscina/",
                  cta: "Curățenie piscină",
                  ms: 14000,
                  title: "Cristalin. Tot sezonul.",
                  subtitle: "Roboți, chimie și accesorii — totul într-un singur loc",
                },
              ]}
            />
          </div>

          {/* Trust badges — full width, în interiorul hero-ului */}
          <div className="mt-6 bg-navy rounded-xl px-6 py-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            {[
              ["LIVRARE ÎN 24-48H", "Rapid și sigur, oriunde în țară"],
              ["CONSULTANȚĂ TEHNICĂ", "Te ghidăm spre echipamentul potrivit"],
              ["EXPERIENȚĂ 15+ ANI", "Specialiști în echipamente de piscină"],
              ["CELE MAI BUNE PREȚURI", "Raport calitate-preț excelent"],
            ].map(([t, d], i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <div className="font-display text-xs font-bold text-white tracking-wide">{t}</div>
                  <div className="text-[11px] text-white/60">{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORII — un rând orizontal cu scroll */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between mb-5">
            <h2 className="font-display text-xl sm:text-3xl font-extrabold tracking-tight text-ink">
              Cumpără pe categorii
            </h2>
            <span className="hidden sm:block mx-5 mb-2 h-px flex-1 bg-gradient-to-r from-primary/30 via-primary/15 to-transparent" aria-hidden="true" />
            <Link href="/produse" className="font-cta text-sm font-medium text-primary-deep hover:underline shrink-0">
              Toate produsele →
            </Link>
          </div>
          <CategoryCarousel categories={categories} />
        </div>
      </section>

      {/* SERVICII — 3 carduri cu foto (imagini preluate de pe totalwater.ro, temporar) */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between mb-6">
            <div>
              <p className="font-cta text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-deep mb-1">Servicii</p>
              <h2 className="font-display text-xl sm:text-3xl font-extrabold tracking-tight text-ink">
                Nu doar echipamente: Ne ocupăm și de piscină
              </h2>
            </div>
            <span className="hidden sm:block mx-5 mb-2 h-px flex-1 bg-gradient-to-r from-primary/30 via-primary/15 to-transparent" aria-hidden="true" />
            <Link href="/servicii" className="font-cta text-sm font-medium text-primary-deep hover:underline shrink-0">
              Toate serviciile →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                img: "/uploads/servicii/piscina-exterior.jpg",
                title: "Construcție piscine",
                desc: "De la trasarea pe teren până la camera tehnică: structură, armătură, turnare și finisaje.",
              },
              {
                img: "/uploads/servicii/placare-aqua.png",
                title: "Placare și finisaje",
                desc: "Mozaic, gresie sau liner — finisaje premium aplicate de echipa noastră, cu garanție.",
              },
              {
                img: "/uploads/servicii/intretinere-aspirare.png",
                title: "Întreținere și mentenanță",
                desc: "Contracte sezoniere: curățenie, control chimie apă, revizie pompe și filtre.",
              },
            ].map((s) => (
              <Link
                key={s.title}
                href="/servicii"
                className="group bg-white rounded-2xl overflow-hidden border border-grout hover:border-primary transition-colors flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-water-50">
                  <Image
                    src={s.img}
                    alt={s.title}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display text-base font-bold text-ink group-hover:text-primary-deep transition-colors">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-slate leading-relaxed flex-1">{s.desc}</p>
                  <span className="mt-3 font-cta text-sm font-semibold text-primary-deep group-hover:underline">
                    Vezi detalii →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA CONFIGURATOR PISCINA — card conturat */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 pb-10">
          <div className="rounded-2xl bg-navy px-6 py-5">
            <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4">
              <p className="font-display text-lg sm:text-xl font-bold text-white text-center sm:text-left">
                Visezi la o piscină? <span className="text-white/70 font-medium">Configureaz-o în 2 minute.</span>
              </p>
              <Link
                href="/configurator-piscina"
                className="btn-pill btn-primary px-7 py-3 text-sm shrink-0"
              >
                Pornește configuratorul →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* POMPE DE FILTRARE — 12 produse, 6 pe rând */}
      {pompe.length > 0 && (
        <section className="bg-white">
          <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between mb-5">
              <div>
                <h2 className="font-display text-xl sm:text-3xl font-extrabold tracking-tight text-ink">
                  Pompe de filtrare
                </h2>
                <p className="mt-1 text-sm text-slate">Pompe de circulație, dozatoare și de caldă — cele mai căutate modele.</p>
              </div>
              <span className="hidden sm:block mx-5 mb-2 h-px flex-1 bg-gradient-to-r from-primary/30 via-primary/15 to-transparent" aria-hidden="true" />
              <Link href="/categorie-produs/filtrare-piscina/pompe-piscina/" className="font-cta text-sm font-medium text-primary-deep hover:underline shrink-0">
                Vezi toate →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-grout border border-grout">
              {pompe.map((p, i) => (
                <div key={p.id} className="bg-white">
                  <ProductTile product={p} index={i} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA CALCULATOR POMPA DE CALDURA — card conturat */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 pb-10">
          <div className="rounded-2xl bg-navy px-6 py-5">
            <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4">
              <p className="font-display text-lg sm:text-xl font-bold text-white text-center sm:text-left">
                Încălzești piscina? <span className="text-white/70 font-medium">Află ce pompă de căldură ți se potrivește.</span>
              </p>
              <Link
                href="/calculator-pompa-de-caldura"
                className="btn-pill btn-primary px-7 py-3 text-sm shrink-0"
              >
                Calculator pompă de căldură →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ASPIRATOARE AUTOMATE — 12 produse, 6 pe rând */}
      {aspiratoare.length > 0 && (
        <section className="bg-water-50">
          <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between mb-5">
              <div>
                <h2 className="font-display text-xl sm:text-3xl font-extrabold tracking-tight text-ink">
                  Aspiratoare automate
                </h2>
                <p className="mt-1 text-sm text-slate">Roboți pentru curățenia piscinei — Zodiac, Dolphin și alții.</p>
              </div>
              <span className="hidden sm:block mx-5 mb-2 h-px flex-1 bg-gradient-to-r from-primary/30 via-primary/15 to-transparent" aria-hidden="true" />
              <Link href="/categorie-produs/curatare-piscina/aspiratoare-automate/" className="font-cta text-sm font-medium text-primary-deep hover:underline shrink-0">
                Vezi toate →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-grout border border-grout">
              {aspiratoare.map((p, i) => (
                <div key={p.id} className="bg-white">
                  <ProductTile product={p} index={i} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CPA — 2 carduri: Magazin / Servicii */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 pb-10">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-grout bg-gradient-to-br from-white to-water-50 p-6 sm:p-8 flex flex-col">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">Magazin</h3>
              <p className="mt-2 text-sm text-slate leading-relaxed flex-1">
                Caută echipamente: Pompe, filtre, încălzire, tratarea apei, liner, accesorii și multe altele.
              </p>
              <Link href="/produse" className="btn-pill btn-primary mt-5 inline-flex w-fit px-6 py-3 text-sm">
                Vezi catalogul →
              </Link>
            </div>
            <div className="rounded-2xl border border-grout bg-gradient-to-br from-white to-water-50 p-6 sm:p-8 flex flex-col">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">Servicii</h3>
              <p className="mt-2 text-sm text-slate leading-relaxed flex-1">
                Construcție, renovare, întreținere și placare, executate de echipa AquaPiscine.
              </p>
              <Link href="/servicii" className="btn-pill btn-primary mt-5 inline-flex w-fit px-6 py-3 text-sm">
                Vezi serviciile →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA CALCULATOR LINER — card conturat */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 pb-10">
          <div className="rounded-2xl bg-navy px-6 py-5">
            <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4">
              <p className="font-display text-lg sm:text-xl font-bold text-white text-center sm:text-left">
                Schimbi linerul? <span className="text-white/70 font-medium">Calculează exact câte m² îți trebuie.</span>
              </p>
              <Link
                href="/calculator-liner"
                className="btn-pill btn-primary px-7 py-3 text-sm shrink-0"
              >
                Calculator liner →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRELATE ȘI DERULATOARE — 12 produse, 6 pe rând */}
      {prelate.length > 0 && (
        <section className="bg-white">
          <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between mb-5">
              <div>
                <h2 className="font-display text-xl sm:text-3xl font-extrabold tracking-tight text-ink">
                  Prelate și derulatoare
                </h2>
                <p className="mt-1 text-sm text-slate">Acoperiri și sisteme de rulare pentru piscină.</p>
              </div>
              <span className="hidden sm:block mx-5 mb-2 h-px flex-1 bg-gradient-to-r from-primary/30 via-primary/15 to-transparent" aria-hidden="true" />
              <Link href="/categorie-produs/prelate-si-derulatoare/" className="font-cta text-sm font-medium text-primary-deep hover:underline shrink-0">
                Vezi toate →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-grout border border-grout">
              {prelate.map((p, i) => (
                <div key={p.id} className="bg-white">
                  <ProductTile product={p} index={i} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* KITURI FILTRARE — 12 produse, 6 pe rând */}
      {kituri.length > 0 && (
        <section className="bg-water-50">
          <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between mb-5">
              <div>
                <h2 className="font-display text-xl sm:text-3xl font-extrabold tracking-tight text-ink">
                  Kituri de filtrare
                </h2>
                <p className="mt-1 text-sm text-slate">Sisteme complete de filtrare pentru piscina ta.</p>
              </div>
              <span className="hidden sm:block mx-5 mb-2 h-px flex-1 bg-gradient-to-r from-primary/30 via-primary/15 to-transparent" aria-hidden="true" />
              <Link href="/categorie-produs/kituri-filtrare/" className="font-cta text-sm font-medium text-primary-deep hover:underline shrink-0">
                Vezi toate →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-grout border border-grout">
              {kituri.map((p, i) => (
                <div key={p.id} className="bg-white">
                  <ProductTile product={p} index={i} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SOLUȚII DE ÎNTREȚINERE — 12 produse, 6 pe rând */}
      {solutii.length > 0 && (
        <section className="bg-white">
          <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between mb-5">
              <div>
                <h2 className="font-display text-xl sm:text-3xl font-extrabold tracking-tight text-ink">
                  Soluții de întreținere
                </h2>
                <p className="mt-1 text-sm text-slate">Clor, corectori de pH, algicid, floculant — tot ce trebuie pentru o apă limpede.</p>
              </div>
              <span className="hidden sm:block mx-5 mb-2 h-px flex-1 bg-gradient-to-r from-primary/30 via-primary/15 to-transparent" aria-hidden="true" />
              <Link href="/categorie-produs/substante-pentru-tratare/" className="font-cta text-sm font-medium text-primary-deep hover:underline shrink-0">
                Vezi toate →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-grout border border-grout">
              {solutii.map((p, i) => (
                <div key={p.id} className="bg-white">
                  <ProductTile product={p} index={i} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CPA — banner promo între secțiuni */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-bold">Echipamente profesionale pentru piscină</h3>
            <p className="mt-1 text-sm text-white/70">Peste 1400 de produse — pompe, filtre, tratamente, accesorii.</p>
          </div>
          <Link href="/produse" className="btn-pill inline-flex bg-white text-navy px-6 py-3 text-sm font-semibold hover:bg-water-100 transition-colors shrink-0">
            Explorează catalogul →
          </Link>
        </div>
      </section>

      {/* OFERTE SĂPTĂMÂNII — cu tab-uri pe categorii */}
      <DealsSection
        tabs={[
          { label: "Liner și accesorii", slug: "liner-si-accesorii" },
          { label: "Mozaic", slug: "mozaic" },
          { label: "Țevi și fitinguri", slug: "tevi-si-fitinguri" },
          { label: "Iluminare piscine", slug: "iluminare-piscine" },
        ]}
      />
    </>
  );
}
