import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROIECTE } from "@/lib/portofoliu";
import { ProjectGallery } from "@/components/ProjectGallery";

export function generateStaticParams() {
  return PROIECTE.filter((p) => p.imagini.length > 0).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = PROIECTE.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.titlu} — Portofoliu Aquapiscine`,
    description: `Proiect realizat de Aquapiscine în ${p.locatie}. Galerie foto cu ${p.imagini.length} imagini din construcție.`,
  };
}

export default async function ProiectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = PROIECTE.find((x) => x.slug === slug && x.imagini.length > 0);
  if (!p) notFound();

  return (
    <div>
      {/* hero cover */}
      <div className="relative h-[46vh] min-h-[320px] w-full overflow-hidden bg-navy">
        <Image
          src={p.cover}
          alt={p.titlu}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 pb-8">
          <Link
            href="/portofoliu/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white transition-colors mb-4"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m15 18-6-6 6-6" />
            </svg>
            Înapoi la proiecte
          </Link>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="rounded-full bg-white/15 backdrop-blur px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                {p.badge === "piscine" ? "Construcție piscină" : "Construcție saună / spa"}
              </span>
              <h1 className="font-display mt-3 text-3xl sm:text-4xl font-extrabold text-white">
                {p.titlu}
              </h1>
              <p className="mt-1.5 flex items-center gap-1.5 text-white/75">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {p.locatie}
              </p>
            </div>
            <span className="rounded-xl bg-white/10 backdrop-blur px-4 py-2.5 text-sm font-semibold text-white">
              {p.imagini.length} fotografii
            </span>
          </div>
        </div>
      </div>

      {/* galerie */}
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="font-display text-lg font-bold text-ink mb-5">
          Galerie foto — apasă pe orice imagine
        </h2>
        <ProjectGallery imagini={p.imagini} titlu={p.titlu} />

        {/* CTA */}
        <div className="mt-12 card !p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl font-extrabold text-ink">
              Îți place ce vezi?
            </h3>
            <p className="mt-1 text-sm text-slate">
              Discută cu echipa noastră despre proiectul tău — consultanță gratuită.
            </p>
          </div>
          <a href="tel:+40762912415" className="btn-primary btn-pill shrink-0">
            Tehnic: 0762 912 415
          </a>
        </div>
      </div>
    </div>
  );
}
