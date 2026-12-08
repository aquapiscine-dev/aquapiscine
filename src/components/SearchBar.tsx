"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef, useCallback } from "react";
import { pretVechi } from "@/lib/pret";

type Suggestion = {
  id: number;
  name: string;
  slug: string;
  price: number;
  sale_price: number | null;
  image_url: string | null;
  category_name: string | null;
  pack_unit?: string | null;
  pack_m2?: number | null;
};

const fmt = (n: number) =>
  `${n.toLocaleString("ro-RO", { minimumFractionDigits: 2 })} RON`;

export function SearchBar() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // închide la click în afara
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const fetchSuggestions = useCallback(async (query: string) => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      setOpen(false);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      setSuggestions(data.ok ? data.products ?? [] : []);
      setOpen(true);
    } catch {
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQ(val);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchSuggestions(val), 250);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = q.trim();
    setOpen(false);
    router.push(query ? `/produse?q=${encodeURIComponent(query)}` : "/produse");
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div ref={wrapRef} className="relative w-full">
      <form role="search" onSubmit={onSubmit}>
        <input
          ref={inputRef}
          type="search"
          value={q}
          onChange={onChange}
          onKeyDown={onKeyDown}
          onFocus={() => suggestions.length > 0 && setOpen(true)}
          placeholder="Caută pompe, filtre, piscine..."
          className="w-full h-10 rounded-lg border border-grout bg-water-50 px-4 pr-10 text-sm text-ink placeholder:text-slate/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          aria-label="Caută produse"
          autoComplete="off"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate/50 hover:text-primary-deep transition-colors"
          aria-label="Caută"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </form>

      {/* Dropdown sugestii */}
      {open && suggestions.length > 0 && (
        <div className="absolute z-50 left-0 right-0 mt-1 bg-white border border-grout rounded-xl shadow-lg overflow-hidden max-h-[70vh] overflow-y-auto">
          {loading && (
            <div className="px-4 py-3 text-sm text-slate">Se caută…</div>
          )}
          {!loading && suggestions.map((p) => (
            <Link
              key={p.id}
              href={`/produse/${p.slug}`}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-3 hover:bg-water-50 transition-colors border-b border-grout last:border-0"
            >
              {p.image_url && (
                <div className="w-10 h-10 rounded-lg bg-water-100 overflow-hidden shrink-0">
                  <Image
                    src={p.image_url}
                    alt={p.name}
                    width={40}
                    height={40}
                    className="object-contain w-full h-full"
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-ink truncate">{p.name}</div>
                <div className="text-xs text-slate">{p.category_name ?? "Produs"}</div>
              </div>
              <div className="text-sm font-bold text-ink whitespace-nowrap">
                {fmt(p.sale_price ?? p.price)}
                {p.pack_unit === "rola" && <span className="text-[10px] font-normal text-slate">/m²</span>}
                {(p.sale_price == null || p.sale_price >= p.price) && (
                  <span className="ml-1 text-[11px] font-normal text-slate line-through">{fmt(pretVechi(p.price))}</span>
                )}
              </div>
            </Link>
          ))}
          <Link
            href={`/produse?q=${encodeURIComponent(q)}`}
            onClick={() => setOpen(false)}
            className="block px-4 py-3 text-center text-sm font-medium text-primary-deep hover:bg-water-50 transition-colors border-t border-grout"
          >
            Vezi toate rezultatele pentru „{q}"
          </Link>
        </div>
      )}
    </div>
  );
}
