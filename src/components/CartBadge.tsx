"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cartCount, cartTotal } from "@/components/AddToCartButton";

export function CartBadge() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const update = () => {
      setCount(cartCount());
      setTotal(cartTotal());
    };
    update();
    window.addEventListener("cart:updated", update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener("cart:updated", update);
      window.removeEventListener("storage", update);
    };
  }, []);

  return (
    <Link href="/cos" className="group flex items-center gap-2.5" aria-label="Coș de cumpărături">
      <span className="hidden sm:block text-right leading-tight">
        <span className="block text-[10px] text-slate/60">
          {count} {count === 1 ? "produs" : "produse"}
        </span>
        <span className="block text-[13px] font-bold text-primary-deep">
          {total.toLocaleString("ro-RO", { minimumFractionDigits: 2 })} RON
        </span>
      </span>
      <span className="relative grid h-10 w-10 place-items-center rounded-full border-2 border-primary-deep text-primary-deep transition-colors group-hover:bg-primary-deep group-hover:text-white">
        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        {count > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white border border-white">
            {count}
          </span>
        )}
      </span>
    </Link>
  );
}
