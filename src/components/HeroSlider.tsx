"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export type HeroSlide = {
  img: string;
  video?: string;
  alt: string;
  href: string;
  cta?: string;
  ms?: number;
  title?: string;
  subtitle?: string;
};

const AUTOPLAY_MS = 6000;

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // păstrează doar clipul activ rulând; restul pe pauză
  useEffect(() => {
    rootRef.current?.querySelectorAll("video").forEach((v, i) => {
      if (i === index) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [index]);

  const go = useCallback((i: number) => {
    setIndex((i + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    timer.current = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      slides[index].ms ?? AUTOPLAY_MS
    );
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [paused, slides, index]);

  const restart = () => {
    if (timer.current) clearInterval(timer.current);
    if (!paused && slides.length > 1) {
      timer.current = setInterval(
        () => setIndex((i) => (i + 1) % slides.length),
        slides[index].ms ?? AUTOPLAY_MS
      );
    }
  };

  return (
    <div
      ref={rootRef}
      className="relative rounded-2xl overflow-hidden border border-grout bg-navy h-full min-h-[300px] lg:min-h-[380px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={s.video ?? s.img}
          className={`absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100 z-10" : "opacity-0 z-0"}`}
          aria-hidden={i !== index}
        >
          {s.video ? (
            <video
              src={s.video}
              poster={s.img}
              autoPlay={i === index}
              muted
              playsInline
              preload={i === 0 ? "auto" : "metadata"}
              onEnded={(e) => {
                if (paused) {
                  e.currentTarget.currentTime = 0;
                  e.currentTarget.play().catch(() => {});
                } else {
                  setIndex((i + 1) % slides.length);
                }
              }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <Image
              src={s.img}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </div>
      ))}

      {/* link overlay per slide */}
      <Link href={slides[index].href} aria-label={slides[index].cta ?? "Vezi oferta"} className="absolute inset-0 z-20" />

      {/* text cinematic — centrat, re-animat la fiecare slide */}
      {(slides[index].title || slides[index].subtitle) && (
        <div
          key={index}
          className="cine-wrap absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
          style={{ ["--cine-life" as string]: `${(slides[index].ms ?? AUTOPLAY_MS) - 700}ms` }}
        >
          {slides[index].title && (
            <h2 className="cine-title font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight max-w-3xl">
              {slides[index].title}
            </h2>
          )}
          <span className="cine-line mt-5 block h-px w-24 sm:w-32 bg-white/80" />
          {slides[index].subtitle && (
            <p className="cine-sub mt-5 text-sm sm:text-base font-medium tracking-wide text-white/90 max-w-xl">
              {slides[index].subtitle}
            </p>
          )}
        </div>
      )}

      {/* CTA */}
      <div className="absolute inset-x-0 bottom-0 z-30 p-6 sm:p-8 pointer-events-none">
        <Link
          href={slides[index].href}
          className="pointer-events-auto inline-flex btn-pill bg-white text-navy px-6 py-3 text-sm font-semibold hover:bg-water-100 transition-colors"
        >
          {slides[index].cta ?? "Vezi oferta"} →
        </Link>
      </div>

      {/* controale */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => { go(index - 1); restart(); }}
            aria-label="Slide anterior"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-40 hidden sm:grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m15 18-6-6 6-6" /></svg>
          </button>
          <button
            type="button"
            onClick={() => { go(index + 1); restart(); }}
            aria-label="Slide următor"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-40 hidden sm:grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m9 18 6-6-6-6" /></svg>
          </button>
          <div className="absolute bottom-3 right-4 z-40 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Pornește derularea automată" : "Oprește derularea automată"}
              className="grid h-7 w-7 place-items-center rounded-full text-white/80 hover:text-white"
            >
              {paused ? (
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              ) : (
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
              )}
            </button>
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => { setIndex(i); restart(); }}
                aria-label={`Slide ${i + 1}`}
                aria-current={i === index}
                className="group grid h-7 min-w-6 place-items-center px-1"
              >
                <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-white" : "w-1.5 bg-white/50 group-hover:bg-white/80"}`} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
