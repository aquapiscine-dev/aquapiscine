"use client";

import { useState } from "react";

const inputCls =
  "w-full h-11 rounded-lg border border-grout px-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  if (status === "sent") {
    return (
      <div className="card p-8 sm:p-10 text-center">
        <div className="mx-auto w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="mt-4 font-display text-xl font-bold text-ink">Mesaj trimis!</h2>
        <p className="mt-2 text-sm text-slate">Îți răspundem în maxim o zi lucrătoare.</p>
      </div>
    );
  }

  return (
    <form
      className="card p-6 sm:p-8 space-y-5"
      onSubmit={async (e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        setStatus("sending");
        try {
          const res = await fetch("/api/lead", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              nume: fd.get("nume"),
              email: fd.get("email"),
              telefon: fd.get("telefon"),
              mesaj: fd.get("mesaj"),
              sursa: "contact",
            }),
          });
          setStatus(res.ok ? "sent" : "error");
        } catch {
          setStatus("error");
        }
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nume" className="block text-sm font-medium text-ink mb-1.5">Nume *</label>
          <input id="nume" name="nume" required className={inputCls} />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink mb-1.5">Email *</label>
          <input id="email" name="email" type="email" required className={inputCls} />
        </div>
      </div>
      <div>
        <label htmlFor="telefon" className="block text-sm font-medium text-ink mb-1.5">Telefon</label>
        <input id="telefon" name="telefon" type="tel" className={inputCls} />
      </div>
      <div>
        <label htmlFor="mesaj" className="block text-sm font-medium text-ink mb-1.5">Mesaj *</label>
        <textarea id="mesaj" name="mesaj" rows={5} required className={`${inputCls} h-auto py-2.5`} />
      </div>
      {status === "error" && (
        <p className="text-sm text-red-600">Ceva n-a mers — încearcă din nou sau sună-ne direct.</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-pill btn-primary px-8 py-3.5 text-sm disabled:opacity-60"
      >
        {status === "sending" ? "Se trimite…" : "Trimite mesajul"}
      </button>
    </form>
  );
}
