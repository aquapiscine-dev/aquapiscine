"use client";

import { useState } from "react";

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [selected, setSelected] = useState(0);
  const current = images[selected];

  return (
    <div>
      <div className="tile aspect-square relative bg-white overflow-hidden">
        {current ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={current}
            alt={alt}
            className="absolute inset-0 h-full w-full object-contain p-6"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-slate/40">Fără imagine</div>
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {images.slice(0, 8).map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelected(i)}
              aria-label={`${alt} — imaginea ${i + 1}`}
              className={`tile aspect-square w-full bg-white p-2 cursor-pointer transition-shadow ${
                i === selected ? "ring-2 ring-primary-deep" : "hover:ring-1 hover:ring-slate/30"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
