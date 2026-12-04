"use client";

import { useMemo, useState } from "react";

const inputCls =
  "w-full h-11 rounded-lg border border-grout px-3 text-sm focus:outline-none focus:border-primary";

function YesNo({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean | null;
  onChange: (v: boolean) => void;
}) {
  return (
    <div>
      <div className="text-sm font-medium text-ink">{label}</div>
      <div className="mt-2 inline-flex rounded-lg border border-grout p-1">
        {([true, false] as const).map((v) => (
          <button
            key={String(v)}
            type="button"
            onClick={() => onChange(v)}
            className={`rounded-md px-5 py-2 text-sm font-medium transition-colors ${
              value === v ? "bg-primary text-white" : "text-slate hover:text-ink"
            }`}
          >
            {v ? "Da" : "Nu"}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function CalculatorPompa() {
  const [volum, setVolum] = useState("");
  const [tempApa, setTempApa] = useState("28");
  const [tempAer, setTempAer] = useState("15");
  const [prelata, setPrelata] = useState<boolean | null>(null);
  const [overflow, setOverflow] = useState<boolean | null>(null);
  const [jocuri, setJocuri] = useState<boolean | null>(null);
  const [umbrire, setUmbrire] = useState<boolean | null>(null);

  const result = useMemo(() => {
    const v = parseFloat(volum.replace(",", "."));
    if (!v || v <= 0) return null;
    const delta = (parseFloat(tempApa) || 28) - (parseFloat(tempAer) || 15);
    // ~0.28 kW/m3 la delta 13°C, scalat liniar dupa diferenta de temperatura
    let kw = v * 0.28 * (delta / 13);
    if (prelata === true) kw *= 0.8;
    if (overflow === true) kw *= 1.1;
    if (jocuri === true) kw *= 1.15;
    if (umbrire === true) kw *= 1.1;
    kw = Math.max(kw, 3);
    const min = Math.round(kw * 10) / 10;
    const lo = Math.round(kw * 0.85);
    const hi = Math.round(kw * 1.15);
    return { min, lo, hi };
  }, [volum, tempApa, tempAer, prelata, overflow, jocuri, umbrire]);

  return (
    <div className="tile p-6 sm:p-8">
      <h2 className="font-display text-xl font-bold text-ink">Datele piscinei</h2>

      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Volumul apei</label>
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
          <label className="block text-sm font-medium text-ink mb-1.5">Temperatura dorită a apei</label>
          <div className="relative">
            <input
              type="text"
              inputMode="decimal"
              value={tempApa}
              onChange={(e) => setTempApa(e.target.value)}
              className={inputCls}
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate">°C</span>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Temperatura medie a aerului</label>
          <div className="relative">
            <input
              type="text"
              inputMode="decimal"
              value={tempAer}
              onChange={(e) => setTempAer(e.target.value)}
              className={inputCls}
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate">°C</span>
          </div>
        </div>
      </div>

      <h3 className="mt-8 font-display text-lg font-bold text-ink">Configurația piscinei</h3>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <YesNo label="Are prelată termică?" value={prelata} onChange={setPrelata} />
        <YesNo label="Piscină overflow?" value={overflow} onChange={setOverflow} />
        <YesNo label="Jocuri de apă?" value={jocuri} onChange={setJocuri} />
        <YesNo label="Zonă umbrită?" value={umbrire} onChange={setUmbrire} />
      </div>

      {result ? (
        <div className="mt-8 rounded-xl border border-grout bg-water-50 p-6 text-center">
          <div className="tile-legend">Putere minimă recomandată</div>
          <div className="mt-2 font-display text-5xl font-bold text-primary-deep">
            {result.min.toLocaleString("ro-RO")} <span className="text-2xl">kW</span>
          </div>
          <p className="mt-3 text-sm text-slate">
            Recomandăm aproximativ <strong className="text-ink">{result.lo} – {result.hi} kW</strong>.
          </p>
        </div>
      ) : (
        <p className="mt-8 rounded-xl border border-dashed border-grout p-6 text-center text-sm text-slate">
          Completează volumul apei ca să vezi puterea necesară.
        </p>
      )}

      <p className="mt-6 text-xs text-slate">
        Rezultatul este o estimare pentru menținerea temperaturii. Pentru o încălzire mai rapidă,
        alegeți un model cu o putere imediat superioară. Ai nevoie de ajutor la alegerea modelului?{" "}
        <a href="/contact" className="text-primary-deep underline">Scrie-ne</a>.
      </p>
    </div>
  );
}
