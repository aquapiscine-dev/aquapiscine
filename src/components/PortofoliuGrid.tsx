"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Proiect } from "@/lib/portofoliu";

const FILTRE = [
  { key: "toate", label: "Toate" },
  { key: "piscine", label: "Construcții Piscine" },
  { key: "saune", label: "Construcții Saune / Spa" },
] as const;

export function PortofoliuGrid({ proiecte }: { proiecte: Proiect[] }) {
  const [filtru, setFiltru] = useState<string>("toate");
  const vizibile = filtru === "toate" ? proiecte : proiecte.filter((p) => p.badge === filtru);

  return (
    <>
      {/* filtre */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTRE.map((f) => {
          const n = f.key === "toate" ? proiecte.length : proiecte.filter((p) => p.badge === f.key).length;
          const active = filtru === f.key;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => setFiltru(f.key)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                active
                  ? "bg-navy text-white shadow-md shadow-navy/25"
                  : "bg-white border border-grout text-slate hover:border-primary hover:text-primary-deep"
              }`}
            >
              {f.label} <span className={active ? "text-white/60" : "text-slate/50"}>({n})</span>
            </button>
          );
        })}
      </div>

      {/* grila */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {vizibile.map((p) => (
          <Link
            key={p.slug}
            href={`/portofoliu/${p.slug}/`}
            className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-navy"
          >
            <Image
              src={p.cover}
              alt={p.titlu}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />

            {/* badge categorie */}
            <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy">
              {p.badge === "piscine" ? "Piscină" : "Saună / Spa"}
            </span>
            {/* numar poze */}
            <span className="absolute top-4 right-4 rounded-full bg-black/50 backdrop-blur px-3 py-1 text-[11px] font-semibold text-white">
              {p.imagini.length} foto
            </span>

            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="font-display text-xl font-extrabold text-white leading-tight">
                {p.titlu}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-white/75">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {p.locatie}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                Vezi proiectul
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
