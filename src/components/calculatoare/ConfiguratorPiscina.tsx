"use client";

import { useMemo, useState } from "react";

/* ---------- Date de pret (estimate, calibrate dupa catalogul real) ---------- */
const EUR_RATE = 5.1;
const LEI = (n: number) => Math.round(n).toLocaleString("ro-RO");

const TIPURI = [
  { v: "clasica", label: "Piscină clasică" },
  { v: "overflow", label: "Piscină overflow" },
  { v: "culoar", label: "Culoar de înot" },
];
const ACCES = [
  { v: "trepte", label: "Trepte romane" },
  { v: "scara", label: "Scară verticală din inox" },
  { v: "fara", label: "Fără trepte sau scară" },
];
const CT = [
  { v: "nu", label: "Nu doresc C.T." },
  { v: "subterana", label: "C.T. subterană - construită" },
  { v: "supraterana", label: "C.T. supraterană - prefabricată" },
];
const FCAT = [
  { v: "liner", label: "Liner PVC" },
  { v: "mozaic", label: "Mozaic de sticlă" },
  { v: "gresie", label: "Gresie ceramică" },
];
const FINISH_MODELS: Record<string, { v: string; label: string; leiMp: number }[]> = {
  liner: [
    { v: "standard", label: "Liner PVC - standard 1.5mm", leiMp: 85 },
    { v: "premium", label: "Liner PVC - premium 1.5mm", leiMp: 105 },
    { v: "3d", label: "Liner PVC - feeling 3D 1.8mm", leiMp: 125 },
  ],
  mozaic: [
    { v: "hartie", label: "Pe suport de hârtie", leiMp: 95 },
    { v: "polybond", label: "Pe suport de polybond", leiMp: 110 },
    { v: "fibra", label: "Pe suport din fibră de sticlă", leiMp: 125 },
  ],
  gresie: [
    { v: "standard", label: "Gresie ceramică standard", leiMp: 129 },
    { v: "premium", label: "Gresie ceramică premium", leiMp: 169 },
  ],
};
const ILUMINAT = [
  { v: "none", label: "Fără iluminat" },
  { v: "alb", label: "Proiector LED alb" },
  { v: "rgb", label: "Proiector LED RGB" },
];
const ILUMINAT_PRET: Record<string, number> = { none: 0, alb: 799, rgb: 1299 };
const ACOPERIRI = [
  { v: "vara", label: "Prelată de vară (izotermă)", leiMp: 49 },
  { v: "ierna", label: "Prelată de iernare", leiMp: 35 },
  { v: "policarbonat", label: "Acoperire din policarbonat (glisantă)", leiMp: 1050, transport: 2500 },
  { v: "lamelara", label: "Acoperire lamelară (rulou)", leiMp: 900, transport: 2500 },
];
const INCALZIRE = [
  { v: "pompa", label: "Pompă de căldură" },
  { v: "schimbator", label: "Schimbător de căldură" },
  { v: "electric", label: "Încălzitor electric" },
];
const TRATARE = [
  { v: "electroliza", label: "Sistem de electroliză (apă sărată)" },
  { v: "dozator", label: "Dozator automat (clor, pH / floculant)" },
  { v: "uv", label: "Sterilizator UV" },
];

const PASI = [
  ["Structură și C.T.", true],
  ["Finisaje și filtrare", true],
  ["Echipamente opționale", true],
  ["Sumar și totaluri", true],
] as const;

const inputCls =
  "w-full h-11 rounded-lg border border-grout px-3 text-sm focus:outline-none focus:border-primary";
const labelCls = "block text-sm font-medium text-ink mb-1.5";

function Sectiune({ titlu, children }: { titlu: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-white p-4 transition-shadow sm:p-5">
      <h3 className="font-display text-sm font-bold uppercase tracking-wide text-primary-deep">
        {titlu}
      </h3>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function RadioOpt({
  name,
  checked,
  onChange,
  label,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <label
      className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-[1.5px] px-4 py-2.5 text-sm font-semibold transition-colors ${
        checked ? "border-primary bg-water-50 text-ink" : "border-grout text-slate hover:border-primary/50"
      }`}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} className="h-5 w-5 shrink-0 accent-[var(--color-primary)]" />
      {label}
    </label>
  );
}

function CheckOpt({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  hint?: string;
}) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-xl border-[1.5px] px-4 py-2.5 text-sm font-semibold transition-colors ${
        checked ? "border-primary bg-water-50 text-ink" : "border-grout text-slate hover:border-primary/50"
      }`}
    >
      <input type="checkbox" checked={checked} onChange={onChange} className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-primary)]" />
      <span>
        {label}
        {hint && <span className="block text-xs font-normal text-slate">{hint}</span>}
      </span>
    </label>
  );
}

/* ---------- Formule de calcul ---------- */
function volum(L: number, W: number, D: number) {
  return L * W * D;
}
function suprafataMp(L: number, W: number, D: number) {
  // fund + pereti; apoi marja 15% pentru finisaje (ca la referinta)
  return (L * W + 2 * (L + W) * D) * 1.15;
}
function suprafataStructura(L: number, W: number) {
  // structura Isoblock se calculeaza pe suprafata fundului (LxW)
  return L * W;
}
function perimtru(L: number, W: number) {
  return 2 * (L + W);
}
function debitRecirculare(vol: number) {
  return vol / 4;
}
// kit filtrare pe transe de debit m3/h: [kit, teava, fittinguri, panou]
function kitFiltrare(debit: number): [number, number, number, number, string] {
  if (debit <= 8) return [2800, 4200, 1500, 820, "Kit filtrare mic (până la 8 m³/h)"];
  if (debit <= 14) return [3615, 5500, 1900, 820, "Kit filtrare AstralPool 14 mc/h sau similar"];
  if (debit <= 20) return [5200, 7000, 2400, 1000, "Kit filtrare 20 mc/h"];
  if (debit <= 30) return [7500, 9000, 3000, 1200, "Kit filtrare 30 mc/h"];
  return [10000, 12000, 4000, 1500, "Kit filtrare >30 mc/h"];
}
function pretPompaCaldura(kwMin: number) {
  if (kwMin <= 14) return 7990;
  if (kwMin <= 20) return 10900;
  if (kwMin <= 28) return 14900;
  return 19900;
}
function pretSchimbator(kw: number) {
  if (kw <= 30) return 2190;
  if (kw <= 50) return 2790;
  if (kw <= 80) return 3990;
  return 5990;
}
function pretIncalzitor(kw: number) {
  const buc = Math.max(1, Math.ceil(kw / 8));
  return buc * 2890;
}
function ghElectroliza(vol: number, tip: string) {
  const factor = { "18-22": 0.8, "22-25": 1, "25-28": 1.2, "peste28": 1.45 }[tip] ?? 1;
  return vol * 0.25 * factor * (tip === "publica" ? 1.5 : 1);
}
function pretElectroliza(gh: number) {
  if (gh <= 20) return 3990;
  if (gh <= 30) return 4990;
  if (gh <= 50) return 6990;
  if (gh <= 80) return 8990;
  return 11990;
}
function pretUV(vol: number) {
  if (vol <= 30) return 5790;
  if (vol <= 60) return 7790;
  if (vol <= 100) return 9990;
  return 12990;
}
function kwPompaCaldura(vol: number) {
  // 28C apa / 15C aer ca referinta
  return Math.max(3, vol * 0.28);
}

const fmt = (n: number) => `${LEI(n)} LEI`;

export default function ConfiguratorPiscina() {
  const [step, setStep] = useState(1);
  const [eroare, setEroare] = useState("");

  // Pas 1
  const [tip, setTip] = useState("");
  const [L, setL] = useState("");
  const [W, setW] = useState("");
  const [D, setD] = useState("");
  const [acces, setAcces] = useState("");
  const [ct, setCt] = useState("");

  // Pas 2
  const [fcat, setFcat] = useState("");
  const [ftype, setFtype] = useState("");
  const [light, setLight] = useState("none");
  const [lightQty, setLightQty] = useState(2);
  const [border, setBorder] = useState("fara");

  // Pas 3
  const [acoperiri, setAcoperiri] = useState<Record<string, boolean>>({});
  const [derulator, setDerulator] = useState(false);
  const [incalzire, setIncalzire] = useState<string[]>([]);
  const [heatsmart, setHeatsmart] = useState(false);
  const [tratare, setTratare] = useState<string[]>([]);
  const [dozatorCount, setDozatorCount] = useState(1);

  // Pas 4 — formular
  const [nume, setNume] = useState("");
  const [telefon, setTelefon] = useState("");
  const [email, setEmail] = useState("");
  const [consultanta, setConsultanta] = useState(false);
  const [gdpr, setGdpr] = useState(false);
  const [trimis, setTrimis] = useState(false);
  const [trimitere, setTrimitere] = useState<"idle" | "loading" | "error">("idle");

  const dim = useMemo(() => {
    const l = parseFloat(L.replace(",", "."));
    const w = parseFloat(W.replace(",", "."));
    const d = parseFloat(D.replace(",", "."));
    if (!l || !w || !d || l <= 0 || w <= 0 || d <= 0) return null;
    return { l, w, d, vol: volum(l, w, d), mp: suprafataMp(l, w, d), perim: perimtru(l, w) };
  }, [L, W, D]);

  /* ---------- Calcul opționale (secțiunea 3) ---------- */
  const calc = useMemo(() => {
    if (!dim) return null;
    const linii: { nume: string; pret: number }[] = [];
    let subOpt = 0;
    const mpSup = dim.mp;
    for (const v of Object.keys(acoperiri)) {
      if (acoperiri[v]) {
        const c = ACOPERIRI.find((a) => a.v === v)!;
        let pret = mpSup * c.leiMp + (c.transport ?? 0);
        linii.push({ nume: `${c.label} (${Math.round(mpSup)} mp)`, pret });
        subOpt += pret;
        if (v === "vara" && derulator) {
          linii.push({ nume: "Derulator telescopic", pret: 2099 });
          subOpt += 2099;
        }
      }
    }
    // incalzire — maxim 2
    const inc = incalzire.slice(0, 2);
    for (const v of inc) {
      if (v === "pompa") {
        const kw = Math.round(kwPompaCaldura(dim.vol) * 10) / 10;
        const p = pretPompaCaldura(kw);
        linii.push({ nume: `Pompă de căldură (~${kw} kW)`, pret: p });
        subOpt += p;
      } else if (v === "schimbator") {
        const kw = Math.round(dim.vol);
        let p = pretSchimbator(kw);
        linii.push({ nume: `Schimbător de căldură titan ~${kw} kW`, pret: p });
        subOpt += p;
        if (heatsmart) {
          linii.push({ nume: "Panou automatizare HeatSmart + pompă Grundfos", pret: 3499 });
          subOpt += 3499;
        }
      } else if (v === "electric") {
        const kw = Math.max(1, Math.round(dim.vol / 6));
        const p = pretIncalzitor(kw);
        linii.push({ nume: `Încălzitor electric ~${kw} kW`, pret: p });
        subOpt += p;
      }
    }
    const tr = tratare.slice(0, 2);
    for (const v of tr) {
      if (v === "electroliza") {
        const gh = Math.ceil(ghElectroliza(dim.vol, "22-25"));
        const p = pretElectroliza(gh);
        linii.push({ nume: `Sistem electroliză apă sărată ~${gh} g/h`, pret: p });
        subOpt += p;
      } else if (v === "dozator") {
        const p = dozatorCount * 1190;
        linii.push({ nume: `Dozator automat (x${dozatorCount} buc)`, pret: p });
        subOpt += p;
      } else if (v === "uv") {
        const p = pretUV(dim.vol);
        linii.push({ nume: "Sterilizator UV", pret: p });
        subOpt += p;
      }
    }

    return { linii, subOpt };
  }, [dim, acces, ct, fcat, ftype, light, lightQty, border, acoperiri, derulator, incalzire, heatsmart, tratare, dozatorCount]);

  const sub1 = useMemo(() => {
    if (!dim) return 0;
    const module = Math.ceil(suprafataStructura(dim.l, dim.w) * 6.9);
    let s = module * 45;
    if (acces === "scara") s += 1200;
    if (acces === "fara") s -= 400;
    if (ct === "supraterana") s += 4000;
    return s;
  }, [dim, acces, ct]);

  const sub2 = useMemo(() => {
    if (!dim || !calc) return 0;
    let s = 0;
    const cantMp = Math.ceil(dim.mp);
    const model = FINISH_MODELS[fcat]?.find((m) => m.v === ftype);
    if (model) {
      s += cantMp * model.leiMp;
      if (fcat !== "liner") s += Math.round(perimtru(dim.l, dim.w)) * 70 + Math.round(cantMp * 139);
    }
    if (border === "include") s += Math.round(perimtru(dim.l, dim.w)) * 95;
    if (light !== "none") s += lightQty * ILUMINAT_PRET[light];
    const [kKit, kTeava, kFitting, kPanou] = kitFiltrare(debitRecirculare(dim.vol));
    s += kKit + kTeava + kFitting + kPanou;
    return s;
  }, [dim, calc, fcat, ftype, border, light, lightQty]);

  const sub3 = calc?.subOpt ?? 0;
  const total = sub1 + sub2 + sub3;

  /* ---------- Navigare ---------- */
  function next() {
    setEroare("");
    if (step === 1) {
      if (!tip) return setEroare("Alegeți tipul de piscină.");
      if (!dim) return setEroare("Completați lungimea, lățimea și adâncimea (valori > 0).");
      if (!acces) return setEroare("Alegeți metoda de acces.");
      if (!ct) return setEroare("Selectați tipul camerei tehnice.");
    }
    if (step === 2) {
      if (!fcat) return setEroare("Alegeți categoria de finisaj.");
      if (!ftype) return setEroare("Selectați modelul de finisaj.");
    }
    setStep((s) => Math.min(4, s + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function back() {
    setEroare("");
    setStep((s) => Math.max(1, s - 1));
  }
  function toggleMax2(list: string[], set: (v: string[]) => void, v: string) {
    set(list.includes(v) ? list.filter((x) => x !== v) : list.length >= 2 ? list : [...list, v]);
  }

  async function trimite() {
    if (!gdpr) return setEroare("Este necesar acordul GDPR pentru a trimite oferta.");
    setTrimitere("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nume,
          telefon,
          email,
          sursa: "configurator-piscina",
          consultanta,
          configuratie: {
            dimensiuni: dim ? `${dim.l}x${dim.w}x${dim.d}` : null,
            tip,
            totalLei: Math.round(total),
            totalEur: Math.round(total / EUR_RATE),
            linii: calc?.linii,
          },
          mesaj: `Ofertă configurator piscină: ${nume} | ${dim ? `${dim.l}x${dim.w}x${dim.d}m` : ""} | total ${fmt(total)}`,
        }),
      });
      if (!res.ok) throw new Error();
      setTrimis(true);
    } catch {
      setTrimitere("error");
    }
  }

  /* ---------- Render ---------- */
  return (
    <div className="tile p-4 sm:p-8">
      {/* Stepper */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
        {PASI.map(([label], i) => {
          const n = i + 1;
          const activ = step === n;
          const facut = step > n;
          return (
            <div key={label} className="flex items-center gap-2">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                  activ ? "bg-primary text-white" : facut ? "bg-success text-white" : "bg-grout text-slate"
                }`}
              >
                {facut ? "✓" : n}
              </span>
              <span className={`text-xs font-semibold uppercase tracking-wide ${activ ? "text-ink" : "text-slate"}`}>
                {label}
              </span>
              {i < PASI.length - 1 && <span className="mx-1 hidden h-px w-8 bg-grout sm:block" />}
            </div>
          );
        })}
      </div>

      <div className="mt-8 space-y-4">
        {/* ============ PASUL 1 ============ */}
        {step === 1 && (
          <>
            <Sectiune titlu="Tipul piscinei">
              <select value={tip} onChange={(e) => setTip(e.target.value)} className={inputCls}>
                <option value="">Selectează tipul de piscină…</option>
                {TIPURI.map((t) => (
                  <option key={t.v} value={t.v}>{t.label}</option>
                ))}
              </select>
            </Sectiune>

            <Sectiune titlu="Dimensiuni bazin principal">
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  ["Lungime (m)", L, setL],
                  ["Lățime (m)", W, setW],
                  ["Adâncime (m)", D, setD],
                ].map(([label, val, set]) => (
                  <div key={label as string}>
                    <label className={labelCls}>{label as string}</label>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={val as string}
                      onChange={(e) => (set as (v: string) => void)(e.target.value)}
                      className={inputCls}
                    />
                  </div>
                ))}
              </div>
              {dim && (
                <p className="text-xs text-slate">
                  Volum estimat: <strong className="text-ink">{LEI(Math.round(dim.vol))} m³</strong>
                </p>
              )}
            </Sectiune>

            <Sectiune titlu="Acces în piscină">
              <div className="grid gap-2 sm:grid-cols-3">
                {ACCES.map((a) => (
                  <RadioOpt key={a.v} name="acces" checked={acces === a.v} onChange={() => setAcces(a.v)} label={a.label} />
                ))}
              </div>
            </Sectiune>

            <Sectiune titlu="Cameră tehnică">
              <select value={ct} onChange={(e) => setCt(e.target.value)} className={inputCls}>
                <option value="">Selectează tipul camerei tehnice…</option>
                {CT.map((c) => (
                  <option key={c.v} value={c.v}>{c.label}</option>
                ))}
              </select>
            </Sectiune>
          </>
        )}

        {/* ============ PASUL 2 ============ */}
        {step === 2 && dim && (
          <>
            <Sectiune titlu="Finisaje">
              <div>
                <div className="text-sm font-medium text-ink">Alege categoria de finisaj</div>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {FCAT.map((f) => (
                    <RadioOpt key={f.v} name="fcat" checked={fcat === f.v} onChange={() => { setFcat(f.v); setFtype(""); }} label={f.label} />
                  ))}
                </div>
              </div>
              {fcat && (
                <div>
                  <label className={labelCls}>
                    {fcat === "mozaic" ? "Selectează tipul de mozaic" : fcat === "gresie" ? "Selectează tipul de gresie" : "Selectează modelul de liner"}
                  </label>
                  <select value={ftype} onChange={(e) => setFtype(e.target.value)} className={inputCls}>
                    <option value="">
                      {fcat === "mozaic" ? "Selectează tipul de mozaic…" : fcat === "gresie" ? "Selectează tipul de gresie…" : "Selectează modelul de liner…"}
                    </option>
                    {FINISH_MODELS[fcat].map((m) => (
                      <option key={m.v} value={m.v}>{m.label}</option>
                    ))}
                  </select>
                  {fcat !== "liner" && (
                    <p className="mt-2 text-xs text-slate">
                      Necesar estimat (cu marjă 15% inclusă): ~{Math.ceil(dim.mp)} mp. Finisajele din
                      mozaic și gresie necesită hidroizolație dedicată (139 lei/mp), evidențiată
                      separat în calcul.
                    </p>
                  )}
                </div>
              )}
            </Sectiune>

            <Sectiune titlu="Iluminat subacvatic">
              <select value={light} onChange={(e) => setLight(e.target.value)} className={inputCls}>
                {ILUMINAT.map((i) => (
                  <option key={i.v} value={i.v}>{i.label}</option>
                ))}
              </select>
              {light !== "none" && (
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-ink">Număr proiectoare:</span>
                    <span className="font-bold text-primary-deep">{lightQty}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={lightQty}
                    onChange={(e) => setLightQty(Number(e.target.value))}
                    className="mt-2 w-full accent-[var(--color-primary)]"
                  />
                </div>
              )}
            </Sectiune>

            <Sectiune titlu="Bordură perimetrală">
              <div className="grid gap-2 sm:grid-cols-2">
                <RadioOpt name="border" checked={border === "fara"} onChange={() => setBorder("fara")} label="Fără bordură perimetrală" />
                <RadioOpt name="border" checked={border === "include"} onChange={() => setBorder("include")} label="Include bordură perimetrală" />
              </div>
            </Sectiune>

            <Sectiune titlu={`Echipament pompare și filtrare (obligatoriu)`}>
              <p className="text-sm text-slate">
                Volum total estimat de apă: <strong className="text-ink">{LEI(Math.round(dim.vol))} m³</strong>
                {" · "}Debit necesar recirculare (tot.vol./4h): minim{" "}
                <strong className="text-ink">{LEI(Math.round(debitRecirculare(dim.vol) * 100) / 100)} m³/h</strong>
              </p>
              {(() => {
                const [kKit, kTeava, kFitting, kPanou, kNume] = kitFiltrare(debitRecirculare(dim.vol));
                return (
                  <div className="rounded-xl border border-success/30 bg-success/5 p-4 text-sm">
                    <p className="font-semibold text-success">✓ Propunerea noastră:</p>
                    <ul className="mt-2 space-y-1 text-slate">
                      <li>• {kNume} : <strong className="text-ink">{fmt(kKit)}</strong></li>
                      <li>• Kit țeavă + fitinguri și accesorii : <strong className="text-ink">{fmt(kTeava)}</strong></li>
                      <li>• Piese de încastrat (skimmer, duze, sifon, conducte) : <strong className="text-ink">{fmt(kFitting)}</strong></li>
                      <li>• Panou electric de control (adăugat automat) : <strong className="text-ink">{fmt(kPanou)}</strong></li>
                    </ul>
                  </div>
                );
              })()}
            </Sectiune>
          </>
        )}

        {/* ============ PASUL 3 ============ */}
        {step === 3 && dim && calc && (
          <>
            <Sectiune titlu="Echipamente opționale">
              <p className="text-sm text-slate">
                Până în acest punct am configurat echiparea de bază (structură, finisaje, filtrare),
                absolut necesară pentru funcționarea piscinei tale. Restul dotărilor din această
                pagină sunt opționale și țin strict de preferințele și confortul dorit.
              </p>
            </Sectiune>

            <Sectiune titlu="Acoperire piscină (opțional)">
              <div className="grid gap-2 sm:grid-cols-2">
                {ACOPERIRI.map((c) => (
                  <CheckOpt
                    key={c.v}
                    checked={!!acoperiri[c.v]}
                    onChange={() => setAcoperiri((a) => ({ ...a, [c.v]: !a[c.v] }))}
                    label={c.label}
                    hint={acoperiri[c.v] ? `Estimat: ${fmt(Math.round(dim.mp * c.leiMp + (c.transport ?? 0)))}` : undefined}
                  />
                ))}
              </div>
              {acoperiri["vara"] && (
                <CheckOpt
                  checked={derulator}
                  onChange={() => setDerulator(!derulator)}
                  label="Adaugă derulator telescopic"
                  hint="+2.099 LEI"
                />
              )}
              <p className="text-xs text-slate">
                * Prețurile pentru sistemele de acoperire sunt pur estimative. Pentru un cost real,
                punctual, vă rugăm să ne contactați.
              </p>
            </Sectiune>

            <Sectiune titlu="Echipament încălzire apă (opțional)">
              <p className="text-xs text-slate">Alege sistemul de încălzire (maxim 2 opțiuni)</p>
              <div className="grid gap-2 sm:grid-cols-3">
                {INCALZIRE.map((i) => (
                  <CheckOpt
                    key={i.v}
                    checked={incalzire.includes(i.v)}
                    onChange={() => toggleMax2(incalzire, setIncalzire, i.v)}
                    label={i.label}
                  />
                ))}
              </div>
              {incalzire.includes("pompa") && (
                <div className="rounded-xl border border-grout bg-water-50 p-4 text-sm">
                  <p className="font-semibold text-success">✓ Recomandare pompă de căldură:</p>
                  <p className="mt-1 text-slate">
                    Putere minimă necesară: <strong className="text-ink">{Math.round(kwPompaCaldura(dim.vol) * 10) / 10} kW</strong>
                    {" — "}recomandăm un model de ~{Math.round(kwPompaCaldura(dim.vol))} kW la preț
                    orientativ de <strong className="text-ink">{fmt(pretPompaCaldura(kwPompaCaldura(dim.vol)))}</strong>.
                  </p>
                  <p className="mt-1 text-xs text-slate">*Calcul efectuat pentru temperatură apă 28°C și aer 15°C.</p>
                </div>
              )}
              {incalzire.includes("schimbator") && (
                <div className="rounded-xl border border-grout bg-water-50 p-4 text-sm">
                  <p className="font-semibold text-success">✓ Recomandare schimbător de căldură:</p>
                  <p className="mt-1 text-slate">
                    Putere minimă necesară: <strong className="text-ink">{Math.round(dim.vol)} kW</strong>
                    {" — "}recomandăm un schimbător din titan la preț de{" "}
                    <strong className="text-ink">{fmt(pretSchimbator(dim.vol))}</strong>.
                  </p>
                  <div className="mt-3">
                    <CheckOpt
                      checked={heatsmart}
                      onChange={() => setHeatsmart(!heatsmart)}
                      label="Adaugă panou automatizare HeatSmart + pompă Grundfos"
                      hint="+3.499 LEI"
                    />
                  </div>
                </div>
              )}
              {incalzire.includes("electric") && (
                <div className="rounded-xl border border-grout bg-water-50 p-4 text-sm">
                  <p className="font-semibold text-success">✓ Recomandare încălzitor electric:</p>
                  <p className="mt-1 text-slate">
                    Volum calculat de apă: <strong className="text-ink">~{LEI(Math.round(dim.vol))} mc</strong>
                    {" — "}recomandăm un încălzitor electric din titan la preț de{" "}
                    <strong className="text-ink">{fmt(pretIncalzitor(Math.max(1, Math.round(dim.vol / 6))))}</strong>.
                  </p>
                </div>
              )}
            </Sectiune>

            <Sectiune titlu="Echipament tratare apă (opțional)">
              <p className="text-xs text-slate">Alege sistemul de tratare (maxim 2 opțiuni)</p>
              <div className="grid gap-2 sm:grid-cols-3">
                {TRATARE.map((t) => (
                  <CheckOpt
                    key={t.v}
                    checked={tratare.includes(t.v)}
                    onChange={() => toggleMax2(tratare, setTratare, t.v)}
                    label={t.label}
                  />
                ))}
              </div>
              {tratare.includes("electroliza") && (
                <div className="rounded-xl border border-grout bg-water-50 p-4 text-sm">
                  <p className="font-semibold text-success">✓ Recomandare sistem de electroliză a sării:</p>
                  <p className="mt-1 text-slate">
                    Capacitate estimată: <strong className="text-ink">~{Math.ceil(ghElectroliza(dim.vol, "22-25"))} g/h</strong>
                    {" — "}preț orientativ <strong className="text-ink">{fmt(pretElectroliza(Math.ceil(ghElectroliza(dim.vol, "22-25"))))}</strong>.
                  </p>
                  <p className="mt-1 text-xs text-slate">* Calculul este estimativ.</p>
                </div>
              )}
              {tratare.includes("dozator") && (
                <div className="rounded-xl border border-grout bg-water-50 p-4 text-sm">
                  <p className="font-semibold text-success">✓ Recomandare dozator automat:</p>
                  <p className="mt-1 text-slate">
                    Prețul unui dozator (pentru pH, clor sau floculant) este de{" "}
                    <strong className="text-ink">1.190 LEI</strong>.
                  </p>
                  <div className="mt-3">
                    <label className={labelCls}>Alegeți numărul de dozatoare:</label>
                    <select value={dozatorCount} onChange={(e) => setDozatorCount(Number(e.target.value))} className={inputCls}>
                      <option value={1}>1 Dozator (ex: doar pH)</option>
                      <option value={2}>2 Dozatoare (ex: pH + clor sau alte combinații)</option>
                    </select>
                  </div>
                </div>
              )}
              {tratare.includes("uv") && (
                <div className="rounded-xl border border-grout bg-water-50 p-4 text-sm">
                  <p className="font-semibold text-success">✓ Recomandare sterilizator UV:</p>
                  <p className="mt-1 text-slate">
                    Volum calculat de apă: <strong className="text-ink">~{LEI(Math.round(dim.vol))} mc</strong>
                    {" — "}preț orientativ <strong className="text-ink">{fmt(pretUV(dim.vol))}</strong>.
                  </p>
                </div>
              )}
            </Sectiune>
          </>
        )}

        {/* ============ PASUL 4 ============ */}
        {step === 4 && dim && calc && (
          <>
            <Sectiune titlu="Sumarul configurației tale">
              <div className="space-y-4 text-sm">
                <div>
                  <p className="tile-legend">1. Structură bazin și C.T.</p>
                  <p className="mt-1 text-slate">
                    Tip: {TIPURI.find((t) => t.v === tip)?.label} ({dim.l}m × {dim.w}m × {dim.d}m)
                    <br />
                    Acces: {ACCES.find((a) => a.v === acces)?.label.toLowerCase()}
                    <br />
                    Cameră tehnică: {CT.find((c) => c.v === ct)?.label.toLowerCase()}
                  </p>
                  <p className="mt-1 font-semibold text-ink">Subtotal: {fmt(sub1)}</p>
                </div>
                <div>
                  <p className="tile-legend">2. Finisaje, iluminat și filtrare</p>
                  <p className="mt-1 text-slate">
                    Finisaj: {fcat && FINISH_MODELS[fcat].find((m) => m.v === ftype)?.label}
                    {border === "include" ? " · cu bordură perimetrală" : " · fără bordură"}
                    {light !== "none" ? ` · ${lightQty}x LED ${light === "alb" ? "alb" : "RGB"}` : ""}
                  </p>
                  <p className="mt-1 font-semibold text-ink">Subtotal: {fmt(sub2)}</p>
                </div>
                <div>
                  <p className="tile-legend">3. Echipamente opționale</p>
                  {sub3 > 0 ? (
                    <ul className="mt-1 space-y-0.5 text-slate">
                      {calc.linii.map((x, i) => (
                        <li key={i}>
                          {x.nume} — <strong className="text-ink">{fmt(x.pret)}</strong>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 text-slate">Fără echipamente opționale.</p>
                  )}
                  <p className="mt-1 font-semibold text-ink">Total opționale: {fmt(sub3)}</p>
                </div>
              </div>
            </Sectiune>

            <div className="rounded-2xl border-2 border-primary/30 bg-water-50 p-6 text-center">
              <div className="tile-legend">Cost estimativ total (bază + opționale)</div>
              <div className="mt-2 font-display text-4xl font-bold text-primary-deep sm:text-5xl">
                {fmt(total)}
              </div>
              <p className="mt-1 text-sm text-slate">
                ~ {Math.round(total / EUR_RATE).toLocaleString("ro-RO")} EUR
              </p>
              <p className="mt-2 text-xs text-slate">
                * Conversie estimativă la cursul de 1 EUR = {EUR_RATE} LEI. Prețurile pot suferi
                mici ajustări în oferta finală.
              </p>
            </div>

            {trimis ? (
              <div className="rounded-2xl border border-success/40 bg-success/5 p-8 text-center">
                <p className="font-display text-2xl font-bold text-success">Cererea a fost trimisă!</p>
                <p className="mt-2 text-sm text-slate">
                  Îți vom trimite oferta pe email la <strong>{email}</strong> în cel mult o zi
                  lucrătoare.
                </p>
                <button onClick={() => { setTrimis(false); setStep(1); }} className="btn-pill btn-ghost mt-6 px-6 py-2.5 text-xs">
                  Configurează altă piscină
                </button>
              </div>
            ) : (
              <Sectiune titlu="Primește oferta pe email">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Nume și prenume</label>
                    <input value={nume} onChange={(e) => setNume(e.target.value)} className={inputCls} required />
                  </div>
                  <div>
                    <label className={labelCls}>Telefon</label>
                    <input value={telefon} onChange={(e) => setTelefon(e.target.value)} type="tel" className={inputCls} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelCls}>E-mail</label>
                    <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className={inputCls} required />
                  </div>
                </div>
                <CheckOpt
                  checked={consultanta}
                  onChange={() => setConsultanta(!consultanta)}
                  label="Doresc consultanță / montaj și doresc să fiu contactat telefonic pentru mai multe detalii."
                />
                <CheckOpt
                  checked={gdpr}
                  onChange={() => setGdpr(!gdpr)}
                  label="Sunt de acord cu prelucrarea datelor mele personale în scopul trimiterii acestei oferte pe email și pentru a fi contactat telefonic (dacă am bifat acest lucru), conform politicii de confidențialitate (GDPR)."
                />
                {eroare && <p className="text-sm font-medium text-sale">{eroare}</p>}
                {trimitere === "error" && (
                  <p className="text-sm font-medium text-sale">A apărut o eroare. Încearcă din nou sau scrie-ne la contact.</p>
                )}
                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <button onClick={back} className="btn-pill btn-ghost px-8 py-3 text-sm">Înapoi</button>
                  <button
                    onClick={trimite}
                    disabled={trimitere === "loading"}
                    className="btn-pill btn-primary flex-1 px-8 py-3 text-sm disabled:opacity-60"
                  >
                    {trimitere === "loading" ? "Se trimite…" : "Trimite oferta pe email"}
                  </button>
                </div>
              </Sectiune>
            )}
          </>
        )}

        {/* Navigare pași 1-3 */}
        {step < 4 && !trimis && (
          <div className="flex items-center justify-between pt-2">
            <button onClick={back} disabled={step === 1} className="btn-pill btn-ghost px-8 py-3 text-sm disabled:opacity-40">
              Înapoi
            </button>
            <button onClick={next} className="btn-pill btn-primary px-8 py-3 text-sm">
              {step === 3 ? "Sumar ofertă" : "Pasul următor"}
            </button>
          </div>
        )}
      </div>

      <p className="mt-8 text-xs text-slate">
        Estimarea e orientativă. Pentru o ofertă exactă ne poți contacta pe pagina de{" "}
        <a href="/contact" className="text-primary-deep underline">contact</a>.
      </p>
    </div>
  );
}
