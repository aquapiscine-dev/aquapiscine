"use client";

import { useMemo, useState } from "react";

const inputCls =
  "w-full h-11 rounded-lg border border-grout px-3 text-sm focus:outline-none focus:border-primary";

const TEMP_BUCKETS = [
  { v: "18-22", label: "18–22 °C", factor: 0.8 },
  { v: "22-25", label: "22–25 °C", factor: 1.0 },
  { v: "25-28", label: "25–28 °C", factor: 1.2 },
  { v: "peste28", label: "Peste 28 °C", factor: 1.45 },
];

export default function CalculatorElectroliza() {
  const [volum, setVolum] = useState("");
  const [persoane, setPersoane] = useState("");
  const [temp, setTemp] = useState("22-25");
  const [tip, setTip] = useState<"privata" | "publica">("privata");

  const result = useMemo(() => {
    const v = parseFloat(volum.replace(",", "."));
    if (!v || v <= 0) return null;
    const p = Math.max(parseFloat(persoane.replace(",", ".")) || 0, 0);
    const bucket = TEMP_BUCKETS.find((b) => b.v === temp)!;

    // Clor liber tinta 2ppm: productia creste cu persoane si temperatura.
    // Baza ~ 0.25 g/h per m3 la 22-25C, +12% per persoana peste 4, bucket factor.
    let gh = v * 0.25 * bucket.factor;
    gh += Math.max(0, p - 4) * v * 0.012;
    if (tip === "publica") gh *= 1.5; // filtrare continua + ciclu minim 5h
    gh = Math.max(gh, 50);

    const min = Math.ceil(gh / 5) * 5;
    const recLo = Math.ceil((min * 1.15) / 5) * 5;
    const recHi = Math.ceil((min * 1.35) / 5) * 5;
    return { min, recLo, recHi };
  }, [volum, persoane, temp, tip]);

  return (
    <div className="tile p-6 sm:p-8">
      <h2 className="font-display text-xl font-bold text-ink">Datele piscinei</h2>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Volumul piscinei</label>
          <div className="relative">
            <input
              type="text"
              inputMode="decimal"
              placeholder="m³"
              value={volum}
              onChange={(e) => setVolum(e.target.value)}
              className={inputCls}
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate">m³</span>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Persoane pe zi</label>
          <div className="relative">
            <input
              type="text"
              inputMode="numeric"
              placeholder="pers."
              value={persoane}
              onChange={(e) => setPersoane(e.target.value)}
              className={inputCls}
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate">pers.</span>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="text-sm font-medium text-ink">Temperatura apei</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {TEMP_BUCKETS.map((b) => (
            <button
              key={b.v}
              type="button"
              onClick={() => setTemp(b.v)}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                temp === b.v
                  ? "border-primary bg-primary text-white"
                  : "border-grout text-slate hover:border-primary hover:text-ink"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <div className="text-sm font-medium text-ink">Tipul piscinei</div>
        <div className="mt-2 inline-flex rounded-lg border border-grout p-1">
          {(
            [
              ["privata", "Piscină privată"],
              ["publica", "Piscină publică"],
            ] as const
          ).map(([v, label]) => (
            <button
              key={v}
              type="button"
              onClick={() => setTip(v)}
              className={`rounded-md px-5 py-2 text-sm font-medium transition-colors ${
                tip === v ? "bg-primary text-white" : "text-slate hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {result ? (
        <div className="mt-8 rounded-xl border border-grout bg-water-50 p-6 text-center">
          <div className="tile-legend">Capacitate minimă necesară</div>
          <div className="mt-2 font-display text-5xl font-bold text-primary-deep">
            {result.min.toLocaleString("ro-RO")} <span className="text-2xl">g/h</span>
          </div>
          <p className="mt-3 text-sm text-slate">
            Vă recomandăm un aparat de minim{" "}
            <strong className="text-ink">
              {result.recLo}–{result.recHi} g/h
            </strong>
            .
          </p>
        </div>
      ) : (
        <p className="mt-8 rounded-xl border border-dashed border-grout p-6 text-center text-sm text-slate">
          Introdu volumul piscinei ca să vezi capacitatea necesară a clorinatorului.
        </p>
      )}

      <div className="mt-8">
        <h3 className="font-display text-lg font-bold text-ink">Cum se face calculul</h3>
        <p className="mt-2 text-sm text-slate">
          Calculul urmărește un nivel de clor liber de 2 ppm, pe baza numărului de înotători și a
          temperaturii apei. Producția în grame pe oră a clorinatorului pentru o piscină publică se
          calculează întotdeauna cu filtrare continuă și cu un ciclu de producție de minim 5 ore.
          Dimensionarea trebuie făcută pentru cea mai defavorabilă zi de utilizare, cu număr maxim de
          înotători și cea mai ridicată temperatură a apei.
        </p>
        <p className="mt-2 text-sm text-slate">
          Se presupune că ceilalți parametri chimici ai apei sunt echilibrați: <strong>pH:</strong>{" "}
          7,2–7,4 · <strong>Alcalinitate:</strong> 80–125 ppm ·{" "}
          <strong>Acid izocianuric:</strong> 20–50 ppm · <strong>Duritate calcică:</strong> 200–400
          ppm · <strong>Sare:</strong> 4,5–5,5 g/L
        </p>
      </div>
    </div>
  );
}
