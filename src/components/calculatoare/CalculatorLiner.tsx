"use client";

import { useMemo, useState } from "react";

const ROLL_MP = 41.25;

export default function CalculatorLiner() {
  const [l, setL] = useState("");
  const [w, setW] = useState("");
  const [h, setH] = useState("");
  const [stairs, setStairs] = useState<"da" | "nu">("nu");

  const result = useMemo(() => {
    const L = parseFloat(l.replace(",", "."));
    const W = parseFloat(w.replace(",", "."));
    const H = parseFloat(h.replace(",", "."));
    if (!L || !W || !H || L <= 0 || W <= 0 || H <= 0) return null;
    const floor = L * W;
    const walls = 2 * (L + W) * H;
    const base = floor + walls;
    const margin = stairs === "da" ? 1.15 : 1.1;
    const mp = Math.ceil(base * margin * 10) / 10;
    return { mp, rolls: Math.ceil(mp / ROLL_MP) };
  }, [l, w, h, stairs]);

  const inputCls =
    "w-full h-11 rounded-lg border border-grout px-3 text-sm focus:outline-none focus:border-primary";

  return (
    <div className="tile p-6 sm:p-8">
      <h2 className="font-display text-xl font-bold text-ink">Dimensiunile piscinei</h2>

      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        {[
          ["Lungime", "L, lungime", l, setL],
          ["Lățime", "l, lățime", w, setW],
          ["Înălțime medie", "h, înălțime medie", h, setH],
        ].map(([label, ph, val, set]) => (
          <div key={label as string}>
            <label className="block text-sm font-medium text-ink mb-1.5">{label as string}</label>
            <div className="relative">
              <input
                type="text"
                inputMode="decimal"
                placeholder={ph as string}
                value={val as string}
                onChange={(e) => (set as (v: string) => void)(e.target.value)}
                className={inputCls}
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate">m</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <div className="text-sm font-medium text-ink">Piscina are scară interioară?</div>
        <div className="mt-2 inline-flex rounded-lg border border-grout p-1">
          {(["da", "nu"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setStairs(v)}
              className={`rounded-md px-5 py-2 text-sm font-medium transition-colors ${
                stairs === v ? "bg-primary text-white" : "text-slate hover:text-ink"
              }`}
            >
              {v === "da" ? "Da" : "Nu"}
            </button>
          ))}
        </div>
        {stairs === "da" && (
          <p className="mt-2 text-xs text-slate">Pierderile la montaj cresc la 15%.</p>
        )}
      </div>

      {result ? (
        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-grout bg-grout sm:grid-cols-2">
          <div className="bg-white p-6 text-center">
            <div className="tile-legend">Suprafață necesară</div>
            <div className="mt-2 font-display text-4xl font-bold text-primary-deep">
              {result.mp.toLocaleString("ro-RO")} <span className="text-xl">mp</span>
            </div>
          </div>
          <div className="bg-white p-6 text-center">
            <div className="tile-legend">Role de 41,25 mp</div>
            <div className="mt-2 font-display text-4xl font-bold text-primary-deep">
              {result.rolls}
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-8 rounded-xl border border-dashed border-grout p-6 text-center text-sm text-slate">
          Completează lungimea, lățimea și înălțimea medie ca să vezi necesarul de liner.
        </p>
      )}

      <p className="mt-6 text-xs text-slate">
        Important: linerul se comercializează la role de 41,25 mp și nu se vinde la metru pătrat.
        Calculul este orientativ — pentru oferta exactă ne poți contacta.
      </p>
    </div>
  );
}
