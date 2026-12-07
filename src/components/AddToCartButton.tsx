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

export function AddToCartButton({ product, disabled }: { product: CartProduct; disabled?: boolean }) {
  const [added, setAdded] = useState(false);

  if (disabled) {
    return (
      <span className="btn-pill px-7 py-3.5 text-sm bg-grout text-slate cursor-not-allowed">
        Indisponibil
      </span>
    );
  }

  return (
    <button
      type="button"
      className="btn-pill btn-primary px-8 py-3.5 text-sm"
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
      {added ? "Adăugat ✓" : "Adaugă în coș"}
    </button>
  );
}
