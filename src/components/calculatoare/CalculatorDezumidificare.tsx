"use client";

import { useMemo, useState } from "react";

const inputCls =
  "w-full h-11 rounded-lg border border-grout px-3 text-sm focus:outline-none focus:border-primary";

const TIPURI = [
  { v: "rezidential", label: "Rezidențial", factor: 1.0 },
  { v: "comercial", label: "Comercial", factor: 1.4 },
  { v: "jacuzzi", label: "Jacuzzi", factor: 1.8 },
] as const;

function NumberField({
  label,
  unit,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  unit: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-ink mb-1.5">{label}</label>
      <div className="relative">
        <input
          type="text"
          inputMode="decimal"
          placeholder={placeholder ?? unit}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={inputCls}
        />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate">
          {unit}
        </span>
      </div>
    </div>
  );
}

export default function CalculatorDezumidificare() {
  const [tip, setTip] = useState<string>("rezidential");
  const [tempAer, setTempAer] = useState("24");
  const [umiditate, setUmiditate] = useState("60");
  const [tempApa, setTempApa] = useState("30");
  const [suprafata, setSuprafata] = useState("");
  const [volum, setVolum] = useState("");
  const [oreFolosire, setOreFolosire] = useState("8");
  const [oreNefolosita, setOreNefolosita] = useState("8");

  const result = useMemo(() => {
    const s = parseFloat(suprafata.replace(",", "."));
    const v = parseFloat(volum.replace(",", "."));
    if (!s || s <= 0 || !v || v <= 0) return null;

    const tA = parseFloat(tempAer) || 24;
    const tW = parseFloat(tempApa) || 30;
    const rh = parseFloat(umiditate) || 60;
    const factor = TIPURI.find((t) => t.v === tip)?.factor ?? 1;

    const deltaT = Math.max(0, tW - tA);
    const usc = Math.max(0.4, 1 - rh / 130); // cu cat tinta e mai uscat, cu atat cere mai mult
    // ~0.035 l/h per mp per °C diferente apa-aer, corectat pe tip si tintă
    const lph = s * 0.035 * deltaT * usc * factor;
    const oreActive = Math.min(24, (parseFloat(oreFolosire) || 0) + (parseFloat(oreNefolosita) || 0));
    const fractie = Math.max(0.3, Math.min(1, oreActive / 24));
    const lzi = lph * 24 * fractie;

    const debitMin = Math.round(v * 2);
    const debitMax = Math.round(v * 4);
    const debitRec = Math.round(v * 3.5);

    return {
      lzi: Math.round(lzi * 10) / 10,
      lph: Math.round(lph * 100) / 100,
      debitMin,
      debitMax,
      debitRec,
      oreAcoperita: Math.max(0, 24 - oreActive),
    };
  }, [tip, tempAer, umiditate, tempApa, suprafata, volum, oreFolosire, oreNefolosita]);

  return (
    <div className="tile p-6 sm:p-8">
      <h2 className="font-display text-xl font-bold text-ink">Datele piscinei și ale încăperii</h2>

      <div className="mt-5">
        <div className="text-sm font-medium text-ink">Tipul de utilizare</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {TIPURI.map((t) => (
            <button
              key={t.v}
              type="button"
              onClick={() => setTip(t.v)}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                tip === t.v
                  ? "border-primary bg-primary text-white"
                  : "border-grout text-slate hover:border-primary hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        <NumberField label="Temperatura aerului" unit="°C" value={tempAer} onChange={setTempAer} />
        <NumberField label="Umiditatea dorită" unit="% RH" value={umiditate} onChange={setUmiditate} />
        <NumberField label="Temperatura apei" unit="°C" value={tempApa} onChange={setTempApa} />
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        <NumberField label="Suprafața oglinzii apei" unit="m²" value={suprafata} onChange={setSuprafata} />
        <NumberField label="Volumul încăperii" unit="m³" value={volum} onChange={setVolum} />
        <div />
      </div>

      <div className="mt-6">
        <h3 className="font-display text-lg font-bold text-ink">Programul pe 24 de ore</h3>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <NumberField label="În folosire" unit="h" value={oreFolosire} onChange={setOreFolosire} />
          <NumberField label="Nefolosită" unit="h" value={oreNefolosita} onChange={setOreNefolosita} />
        </div>
        {result && (
          <p className="mt-3 text-sm text-slate">
            Orele acoperită se calculează singure:{" "}
            <strong className="text-ink">{result.oreAcoperita}h</strong> (24 minus orele în folosire și
            nefolosită).
          </p>
        )}
      </div>

      {result ? (
        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-grout bg-grout sm:grid-cols-2">
          <div className="bg-white p-6 text-center">
            <div className="tile-legend">Capacitate de dezumidificare</div>
            <div className="mt-2 font-display text-4xl font-bold text-primary-deep">
              {result.lzi.toLocaleString("ro-RO")} <span className="text-xl">l/zi</span>
            </div>
            <p className="mt-1 text-xs text-slate">{result.lph} l/h</p>
          </div>
          <div className="bg-white p-6 text-center">
            <div className="tile-legend">Debit de aer recomandat</div>
            <div className="mt-2 font-display text-4xl font-bold text-primary-deep">
              ~{result.debitRec.toLocaleString("ro-RO")} <span className="text-xl">m³/h</span>
            </div>
            <p className="mt-1 text-xs text-slate">
              interval {result.debitMin} – {result.debitMax} m³/h (2–4× volumul pe oră)
            </p>
          </div>
        </div>
      ) : (
        <p className="mt-8 rounded-xl border border-dashed border-grout p-6 text-center text-sm text-slate">
          Completează suprafața oglinzii și volumul încăperii ca să vezi rezultatul.
        </p>
      )}

      <p className="mt-6 text-xs text-slate">
        Rezultatul este orientativ, pentru umiditate și debit de aer. Pentru alegerea echipamentului,
        cere o dimensionare de la echipa noastră. Ai nevoie de ajutor?{" "}
        <a href="/contact" className="text-primary-deep underline">Scrie-ne</a>.
      </p>
    </div>
  );
}
