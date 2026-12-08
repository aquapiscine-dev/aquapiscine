"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export function ProjectGallery({ imagini, titlu }: { imagini: string[]; titlu: string }) {
  const [deschis, setDeschis] = useState<number | null>(null);

  const inchide = useCallback(() => setDeschis(null), []);
  const nav = useCallback(
    (dir: 1 | -1) =>
      setDeschis((i) => (i === null ? null : (i + dir + imagini.length) % imagini.length)),
    [imagini.length]
  );

  useEffect(() => {
    if (deschis === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") inchide();
      if (e.key === "ArrowRight") nav(1);
      if (e.key === "ArrowLeft") nav(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [deschis, inchide, nav]);

  return (
    <>
      {/* masonry */}
      <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 [&>button]:mb-3">
        {imagini.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setDeschis(i)}
            className="relative block w-full overflow-hidden rounded-xl group cursor-zoom-in break-inside-avoid"
          >
            <Image
              src={src}
              alt={`${titlu} — foto ${i + 1}`}
              width={800}
              height={600}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-navy/0 transition-colors group-hover:bg-navy/15" />
          </button>
        ))}
      </div>

      {/* lightbox */}
      {deschis !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center"
          onClick={inchide}
          role="dialog"
          aria-modal="true"
          aria-label={`Galerie ${titlu}`}
        >
          {/* counter */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white">
            {deschis + 1} / {imagini.length}
          </div>

          {/* inchide */}
          <button
            type="button"
            onClick={inchide}
            aria-label="Închide"
            className="absolute top-4 right-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* prev/next */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); nav(-1); }}
            aria-label="Anterior"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); nav(1); }}
            aria-label="Următor"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m9 18 6-6-6-6" />
            </svg>
          </button>

          {/* imaginea */}
          <div
            className="relative max-h-[85vh] max-w-[92vw]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={imagini[deschis]}
              alt={`${titlu} — foto ${deschis + 1}`}
              width={1600}
              height={1200}
              className="max-h-[85vh] w-auto h-auto object-contain rounded-lg"
              priority
            />
          </div>
        </div>
      )}
    </>
  );
}
