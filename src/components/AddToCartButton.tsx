"use client";

import { useState } from "react";

export type CartProduct = {
  id: number;
  sku: string;
  name: string;
  price: number;
  image: string | null;
  slug: string;
  weight?: number | null;
  categoryId?: number | null;
  qty?: number;
  packUnit?: string | null;
  packM2?: number | null;
};

// Pentru produse vandute la pachet (ex. liner = 1 rola), transformam
// produsul primit (cu pretul per m2) in unitatea reala de vanzare.
export function inCartUnit(p: CartProduct): CartProduct {
  if (p.packUnit !== "rola" || !p.packM2 || p.packM2 <= 0) return p;
  const m2 = Number(p.packM2);
  return {
    ...p,
    name: `${p.name} — rolă ${m2} m²`,
    price: Math.round(p.price * m2 * 100) / 100,
    weight: p.weight != null && p.weight > 0
      ? (p.weight <= 5 ? Math.round(p.weight * m2 * 10) / 10 : Math.max(p.weight, 30))
      : p.weight,
  };
}

const CART_KEY = "aquapiscine_cart";

export function getCart(): CartProduct[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) ?? "[]") as CartProduct[];
    return raw.map((i) => ({ ...i, qty: i.qty && i.qty > 0 ? i.qty : 1 }));
  } catch {
    return [];
  }
}

export function saveCart(items: CartProduct[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("cart:updated"));
}

export function cartCount(): number {
  return getCart().reduce((s, i) => s + (i.qty ?? 1), 0);
}

export function cartTotal(): number {
  return getCart().reduce((s, i) => s + i.price * (i.qty ?? 1), 0);
}

export function AddToCartButton({ product, disabled, className = "" }: { product: CartProduct; disabled?: boolean; className?: string }) {
  const [added, setAdded] = useState(false);

  if (disabled) {
    return (
      <span className={`btn-pill px-7 py-3.5 text-sm bg-grout text-slate cursor-not-allowed ${className}`}>
        Indisponibil
      </span>
    );
  }

  return (
    <button
      type="button"
      className={`btn-pill btn-primary px-8 py-3.5 text-sm ${className}`}
      onClick={() => {
        const item = inCartUnit(product);
        const cart = getCart();
        const existing = cart.find((i) => i.id === product.id);
        if (existing) {
          saveCart(cart.map((i) => (i.id === product.id ? { ...item, qty: (i.qty ?? 1) + 1 } : i)));
        } else {
          saveCart([...cart, { ...item, qty: 1 }]);
        }
        setAdded(true);
        setTimeout(() => setAdded(false), 1600);
      }}
    >
      <svg className="w-[18px] h-[18px] -ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
      </svg>
      {added ? "Adăugat ✓" : "Adaugă în coș"}
    </button>
  );
}
