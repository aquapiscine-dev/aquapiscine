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
    <Link href="/cos" className="flex items-center gap-2 text-sm font-medium text-slate hover:text-primary-deep transition-colors">
      <span className="relative">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        {count > 0 && (
          <span className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
            {count}
          </span>
        )}
      </span>
      <span className="hidden sm:inline">
        {count} {count === 1 ? "produs" : "produse"}
      </span>
      <span className="hidden sm:inline text-slate/60">{total.toLocaleString("ro-RO", { minimumFractionDigits: 2 })} RON</span>
    </Link>
  );
}
