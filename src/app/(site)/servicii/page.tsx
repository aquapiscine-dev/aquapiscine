import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SHOWROOM } from "@/lib/site";

export const metadata: Metadata = {
  title: "Servicii",
  description:
    "Consultanță, construcție piscine, montaj echipamente, întreținere, saune și spa, reparații și modernizări — echipa Aquapiscine se ocupă de piscina ta cap-coadă.",
};

const SERVICES = [
  {
    nr: "I.",
    title: "Consultanță și proiectare",
    desc: "Venim la fața locului, ascultăm ce îți dorești și dimensionăm totul corect: forma bazinului, filtrarea, încălzirea, tratarea apei. Primești o ofertă clară, detaliată pe etape, fără costuri ascunse.",
  },
  {
    nr: "II.",
    title: "Construcție piscine",
    desc: "Piscine din beton, cu liner sau mozaic, cu skimmere sau deversor. Coordonăm lucrarea de la săpătură la umplerea bazinului și îți spunem sincer ce merită investiția și ce nu.",
  },
  {
    nr: "III.",
    title: "Instalare echipamente",
    desc: "Pompe, filtre, pompe de căldură, clorinatoare cu sare, automatizări și iluminat. Montăm corect, punem în funcțiune și îți explicăm pe înțelesul tuturor cum folosești fiecare echipament.",
  },
  {
    nr: "IV.",
    title: "Întreținere și mentenanță",
    desc: "Pornirea sezonului, verificări periodice, tratarea apei și pregătirea corectă pentru iarnă. Pentru piscinele din zona noastră oferim abonamente de întreținere — tu doar te bucuri de apă.",
  },
  {
    nr: "V.",
    title: "Saune și spa",
    desc: "Saune interioare și exterioare, căzi cu hidromasaj, ciubere. Te ajutăm cu alegerea, livrarea și montajul, ca să devină parte firească a casei tale.",
  },
  {
    nr: "VI.",
    title: "Reparații și modernizări",
    desc: "Schimbarea linerului, a pompei sau a filtrului, trecerea la tratare cu sare, încălzire mai eficientă. Diagnosticăm corect și îți spunem ce merită modernizat și ce mai rezistă.",
  },
];

const PORTOFOLIO = [
  { img: "/uploads/portofoliu/eleven-angels/01.webp", alt: "Piscină Eleven Angels" },
  { img: "/uploads/portofoliu/piscina-domnesti/01.webp", alt: "Piscină privată Domnești" },
  { img: "/uploads/portofoliu/piscina-stefanesti/01.webp", alt: "Piscină Ștefănești" },
];

export default function ServiciiPage() {
  return (
    <div className="depth-bg min-h-screen">
      {/* HERO */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <p className="font-cta text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50 mb-3">
            Servicii Aquapiscine
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl leading-tight">
            Nu vindem doar echipamente. Ne ocupăm de piscina ta.
          </h1>
          <p className="mt-5 text-white/70 max-w-2xl leading-relaxed">
            De la prima schiță până la întreținerea de sezon: proiectăm, construim,
            montăm și întreținem — cu aceeași echipă, de la început până la capăt.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-pill btn-primary px-8 py-3.5 text-sm">
              Cere ofertă
            </Link>
            <a
              href="tel:+40772286246"
              className="btn-pill px-8 py-3.5 text-sm border border-white/30 text-white hover:bg-white/10 transition-colors"
            >
              Sună: 0772 286 246
            </a>
          </div>
        </div>
      </section>

      {/* SERVICII — grila cu numerale romane si linii fine */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
            {SERVICES.map((s) => (
              <div key={s.nr} className="border-t border-grout pt-6 pb-10">
                <span className="font-cta text-sm font-semibold text-primary-deep">{s.nr}</span>
                <h2 className="mt-3 font-display text-xl font-bold text-ink">{s.title}</h2>
                <p className="mt-3 text-sm text-slate leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTOFOLIU */}
      <section className="bg-water-50">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <h2 className="font-display text-xl sm:text-3xl font-extrabold tracking-tight text-ink">
                Lucrări pe care le poți vedea
              </h2>
              <p className="mt-1 text-sm text-slate">
                Piscine construite și echipate de noi — cu poze reale, nu randări.
              </p>
            </div>
            <span className="hidden sm:block mx-5 mb-2 h-px flex-1 bg-gradient-to-r from-primary/30 via-primary/15 to-transparent" aria-hidden="true" />
            <Link href="/portofoliu" className="font-cta text-sm font-medium text-primary-deep hover:underline shrink-0">
              Tot portofoliul →
            </Link>
          </div>
          <Link href="/portofoliu" className="group grid grid-cols-3 gap-3 sm:gap-5">
            {PORTOFOLIO.map((p) => (
              <div key={p.img} className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-grout">
                <Image
                  src={p.img}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 640px) 30vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </Link>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="card p-8 sm:p-12 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
              Hai să vorbim despre piscina ta
            </h2>
            <p className="mt-3 text-slate max-w-xl mx-auto">
              Spune-ne ce ai în plan — construcție, montaj sau doar o problemă de rezolvat —
              și revenim cu o ofertă concretă.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn-pill btn-primary px-8 py-3.5 text-sm">
                Cere ofertă
              </Link>
              <a
                href={SHOWROOM.harta}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-ghost px-8 py-3.5 text-sm"
              >
                Vizitează showroom-ul
              </a>
            </div>
            <p className="mt-5 text-xs text-slate">{SHOWROOM.adresaScurt} · Luni–Vineri 09:00–18:00</p>
          </div>
        </div>
      </section>
    </div>
  );
}
