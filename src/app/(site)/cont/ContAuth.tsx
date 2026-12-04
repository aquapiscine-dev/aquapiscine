"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-grout bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";
const labelCls = "mb-1.5 block font-cta text-xs font-semibold uppercase tracking-wide text-slate";

export function ContAuth({ initial = "login" }: { initial?: "login" | "register" }) {
  const router = useRouter();
  const [mod, setMod] = useState<"login" | "register">(initial);
  const [nume, setNume] = useState("");
  const [email, setEmail] = useState("");
  const [telefon, setTelefon] = useState("");
  const [parola, setParola] = useState("");
  const [parola2, setParola2] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (mod === "register") {
      if (!nume.trim()) return setError("Numele este obligatoriu.");
      if (parola.length < 8) return setError("Parola trebuie să aibă minim 8 caractere.");
      if (parola !== parola2) return setError("Parolele nu coincid.");
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/client/${mod}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mod === "login"
            ? { email, parola }
            : { nume: nume.trim(), email, telefon, parola }
        ),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Eroare. Încearcă din nou.");
        setLoading(false);
        return;
      }
      router.push("/cont");
      router.refresh();
    } catch {
      setError("Eroare de conexiune.");
      setLoading(false);
    }
  }

  return (
    <div className="tile mx-auto max-w-md p-8">
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-grout/40 p-1">
        {(["login", "register"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => { setMod(m); setError(null); }}
            className={`rounded-lg py-2.5 font-cta text-sm font-bold transition-colors ${
              mod === m ? "bg-white text-ink shadow-sm" : "text-slate hover:text-ink"
            }`}
          >
            {m === "login" ? "Autentificare" : "Înregistrare"}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="mt-6 space-y-4">
        {mod === "register" && (
          <>
            <div>
              <label className={labelCls}>Nume și prenume</label>
              <input className={inputCls} value={nume} onChange={(e) => setNume(e.target.value)} autoComplete="name" />
            </div>
            <div>
              <label className={labelCls}>Telefon</label>
              <input className={inputCls} type="tel" value={telefon} onChange={(e) => setTelefon(e.target.value)} autoComplete="tel" />
            </div>
          </>
        )}
        <div>
          <label className={labelCls}>Email</label>
          <input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
        </div>
        <div>
          <label className={labelCls}>Parolă {mod === "register" && <span className="text-slate/60 normal-case">(min. 8 caractere)</span>}</label>
          <input className={inputCls} type="password" value={parola} onChange={(e) => setParola(e.target.value)} autoComplete={mod === "login" ? "current-password" : "new-password"} required minLength={mod === "register" ? 8 : 1} />
        </div>
        {mod === "register" && (
          <div>
            <label className={labelCls}>Confirmă parola</label>
            <input className={inputCls} type="password" value={parola2} onChange={(e) => setParola2(e.target.value)} autoComplete="new-password" />
          </div>
        )}
        {error && <div className="rounded-lg border border-sale/30 bg-sale/10 px-4 py-3 font-cta text-sm text-sale">{error}</div>}
        <button type="submit" disabled={loading} className="btn-pill btn-primary w-full py-3.5 text-sm disabled:opacity-60">
          {loading ? "Se procesează…" : mod === "login" ? "Autentificare" : "Creează contul"}
        </button>
      </form>
    </div>
  );
}
