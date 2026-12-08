"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Cat = { id: number | string; slug: string; name: string; image?: string | null };

const STEP_MS = 3000;

export function CategoryCarousel({ categories }: { categories: Cat[] }) {
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  useEffect(() => {
    const el = track.current;
    if (!el || categories.length < 4) return;
    const t = setInterval(() => {
      if (paused.current || !el) return;
      const card = el.querySelector("a");
      const pas = card ? card.getBoundingClientRect().width + 16 : 208;
      const laCapat = el.scrollLeft + el.clientWidth >= el.scrollWidth - 16;
      if (laCapat) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: pas, behavior: "smooth" });
      }
    }, STEP_MS);
    return () => clearInterval(t);
  }, [categories.length]);

  return (
    <div
      ref={track}
      onPointerEnter={() => { paused.current = true; }}
      onPointerLeave={() => { paused.current = false; }}
      onTouchStart={() => { paused.current = true; }}
      onTouchEnd={() => { paused.current = false; }}
      className="flex gap-4 overflow-x-auto pb-3 snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {categories.map((c) => (
        <Link
          key={c.id}
          href={`/categorie-produs/${c.slug}/`}
          className="group relative shrink-0 w-44 snap-start bg-white border border-grout rounded-xl overflow-hidden hover:border-primary transition-colors"
        >
          <div className="relative aspect-square bg-water-50 overflow-hidden">
            {c.image ? (
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="176px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center font-display text-4xl font-extrabold text-grout">
                {c.name.charAt(0)}
              </div>
            )}
          </div>
          <div className="px-3 py-2.5 flex items-center justify-between gap-2">
            <span className="font-display text-[13px] font-bold text-ink group-hover:text-primary-deep transition-colors leading-tight">
              {c.name}
            </span>
            <svg className="w-4 h-4 shrink-0 text-slate/40 group-hover:text-primary-deep transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </Link>
      ))}
    </div>
  );
}
