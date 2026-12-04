"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { getCart, saveCart, type CartProduct } from "@/components/AddToCartButton";
import { SHOWROOM } from "@/lib/site";
import { JUDETE } from "@/lib/judete";
import { greutateColet, estePaletizat, PRET_PALETIZAT_RON } from "@/lib/livrare";

const fmt = (n: number) =>
  `${n.toLocaleString("ro-RO", { minimumFractionDigits: 2 })} RON`;

type CurierOptiune = { serviceId: number; courierName: string; serviceName: string; price: number };

const inputCls =
  "w-full rounded-lg border border-grout bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";
const labelCls = "mb-1.5 block font-cta text-xs font-semibold uppercase tracking-wide text-slate";

function Field({ label, children, required }: { label: string; children: React.ReactNode; required?: boolean }) {
  return (
    <div>
      <label className={labelCls}>
        {label} {required && <span className="text-sale">*</span>}
      </label>
      {children}
    </div>
  );
}

export function CheckoutForm() {
  const router = useRouter();
  const [items, setItems] = useState<CartProduct[] | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  // Contact
  const [prenume, setPrenume] = useState("");
  const [nume, setNume] = useState("");
  const [email, setEmail] = useState("");
  const [telefon, setTelefon] = useState("");

  // Livrare
  const [livrareTip, setLivrareTip] = useState<"curier" | "paletizat" | "ridicare">("curier");
  const [adresa, setAdresa] = useState("");
  const [bloc, setBloc] = useState("");
  const [apartament, setApartament] = useState("");
  const [oras, setOras] = useState("");
  const [judet, setJudet] = useState("");
  const [codPostal, setCodPostal] = useState("");
  const [notaClient, setNotaClient] = useState("");
  const [curierOptiuni, setCurierOptiuni] = useState<CurierOptiune[]>([]);
  const [curierSelectat, setCurierSelectat] = useState<number | null>(null);
  const [estimareLoading, setEstimareLoading] = useState(false);
  const [estimareError, setEstimareError] = useState<string | null>(null);

  // Facturare
  const [peFirma, setPeFirma] = useState(false);
  const [fDenumire, setFDenumire] = useState("");
  const [fCui, setFCui] = useState("");
  const [fAdresa, setFAdresa] = useState("");
  const [fJudet, setFJudet] = useState("");
  const [fCodPostal, setFCodPostal] = useState("");
  const [fRegComert, setFRegComert] = useState("");
  const [fIban, setFIban] = useState("");

  // Plata
  const [plata, setPlata] = useState<"card" | "ramburs">("card");

  // Cont opțional
  const [creeazaCont, setCreeazaCont] = useState(false);
  const [parola, setParola] = useState("");
  const [parola2, setParola2] = useState("");

  const [gdpr, setGdpr] = useState(false);

  useEffect(() => {
    setItems(getCart());
  }, []);

  const subtotal = useMemo(
    () => (items ?? []).reduce((s, i) => s + i.price * (i.qty ?? 1), 0),
    [items]
  );
  const greutate = useMemo(() => greutateColet(items ?? []), [items]);
  const paletizat = estePaletizat(greutate);
  const curierPret = curierOptiuni.find((o) => o.serviceId === curierSelectat)?.price ?? 0;
  const costLivrare =
    livrareTip === "ridicare" ? 0
    : livrareTip === "paletizat" ? PRET_PALETIZAT_RON
    : curierSelectat != null ? curierPret
    : 0;
  const total = subtotal + costLivrare;

  // Greutatea decide metoda de livrare: >25kg => paletizat (implicit), altfel curier ColetOnline
  useEffect(() => {
    if (items === null) return;
    if (paletizat && livrareTip === "curier") setLivrareTip("paletizat");
    if (!paletizat && livrareTip === "paletizat") setLivrareTip("curier");
  }, [paletizat, items, livrareTip]);

  useEffect(() => {
    if ((livrareTip === "ridicare" || livrareTip === "paletizat") && plata === "ramburs") setPlata("card");
  }, [livrareTip, plata]);

  // Orice modificare a adresei invalideaza estimarea
  useEffect(() => {
    setCurierOptiuni([]);
    setCurierSelectat(null);
    setEstimareError(null);
  }, [adresa, oras, judet, codPostal, bloc, apartament, greutate]);

  if (done) {
    return (
      <div className="depth-bg min-h-screen">
        <div className="mx-auto max-w-lg px-4 py-20 text-center">
          <div className="tile-legend">Comandă înregistrată</div>
          <h1 className="font-display mt-3 text-3xl font-bold text-ink">Mulțumim!</h1>
          <p className="mt-3 text-slate">
            Comanda ta <span className="font-semibold text-ink">{done}</span> a fost înregistrată.
          </p>
          {plata === "ramburs" && (
            <p className="mt-4 rounded-lg border border-grout bg-water-50 p-4 text-sm text-slate">
              Vei plăti ramburs curierului la livrare. Comanda se procesează imediat.
            </p>
          )}
          {plata === "card" && (
            <p className="mt-4 rounded-lg border border-grout bg-water-50 p-4 text-sm text-slate">
              Vei fi redirectat către pagina securizată de plată online.
            </p>
          )}
          {livrareTip === "ridicare" && (
            <p className="mt-4 rounded-lg border border-grout bg-water-50 p-4 text-sm text-slate">
              Ridici comanda de la showroom: <span className="font-semibold text-ink">{SHOWROOM.adresa}</span>.
            </p>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/produse" className="btn-pill btn-primary px-8 py-3.5 text-sm">
              Continuă cumpărăturile
            </Link>
            <Link href="/cont" className="btn-pill px-8 py-3.5 text-sm border border-grout text-ink hover:border-primary">
              Contul meu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items === null) {
    return <div className="depth-bg min-h-screen"><div className="mx-auto max-w-[1600px] px-4 py-20 text-center text-slate">Se încarcă…</div></div>;
  }

  if (items.length === 0) {
    return (
      <div className="depth-bg min-h-screen">
        <div className="mx-auto max-w-md px-4 py-20 text-center">
          <h1 className="font-display text-3xl font-bold text-ink">Coșul este gol</h1>
          <Link href="/produse" className="btn-pill btn-primary mt-8 inline-flex px-8 py-3.5 text-sm">
            Vezi produsele
          </Link>
        </div>
      </div>
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!prenume.trim() || !nume.trim() || !email.trim()) {
      setError("Completează numele, prenumele și emailul.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Adresa de email nu este validă.");
      return;
    }
    if ((livrareTip === "curier" || livrareTip === "paletizat") && (!adresa.trim() || !oras.trim() || !judet)) {
      setError("Completează adresa de livrare (strada, orașul, județul).");
      return;
    }
    if (livrareTip === "curier" && !curierSelectat) {
      setError("Alege un curier din lista de mai jos.");
      return;
    }
    if (peFirma && (!fDenumire.trim() || !fCui.trim())) {
      setError("Pentru factură pe firmă completează denumirea și CUI-ul.");
      return;
    }
    if (creeazaCont) {
      if (parola.length < 8) {
        setError("Parola trebuie să aibă minim 8 caractere.");
        return;
      }
      if (parola !== parola2) {
        setError("Parolele nu coincid.");
        return;
      }
    }
    if (!gdpr) {
      setError("Confirmă acceptarea termenilor și GDPR pentru a continua.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/command", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          produse: items,
          contact: { prenume: prenume.trim(), nume: nume.trim(), email: email.trim(), telefon: telefon.trim() },
          livrare: {
            tip: livrareTip,
            adresa: adresa.trim(),
            bloc: bloc.trim(),
            apartament: apartament.trim(),
            oras: oras.trim(),
            judet,
            codPostal: codPostal.trim(),
            serviceId: curierSelectat ?? undefined,
          },
          facturare: peFirma
            ? {
                peFirma: true,
                denumire: fDenumire.trim(),
                cui: fCui.trim(),
                adresa: fAdresa.trim(),
                judet: fJudet.trim(),
                codPostal: fCodPostal.trim(),
                registruComert: fRegComert.trim(),
                iban: fIban.trim(),
              }
            : { peFirma: false },
          plata,
          notaClient: notaClient.trim(),
          creeazaCont,
          parola: creeazaCont ? parola : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Eroare la trimiterea comenzii. Încearcă din nou.");
        setSubmitting(false);
        return;
      }
      saveCart([]);

      // Plata cu cardul → redirect către Plati.online
      if (plata === "card") {
        const payRes = await fetch("/api/payment/init", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ numarComanda: data.numarComanda }),
        });
        const pay = await payRes.json();
        if (payRes.ok && pay.ok && pay.redirectUrl) {
          window.location.href = pay.redirectUrl;
          return; // navigare în curs — nu resetăm submitting
        }
        setError(pay.error ?? "Plata online nu este disponibilă momentan. Alege altă metodă de plată.");
        setSubmitting(false);
        return;
      }

      setDone(data.numarComanda);
      window.scrollTo(0, 0);
    } catch {
      setError("Eroare de conexiune. Încearcă din nou.");
      setSubmitting(false);
    }
  }

  const count = items.reduce((s, i) => s + (i.qty ?? 1), 0);

  return (
    <form onSubmit={submit} className="depth-bg min-h-screen">
      <div className="mx-auto max-w-6xl px-3 sm:px-4 lg:px-8 py-6 sm:py-10">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">Finalizarea comenzii</h1>
        <p className="font-cta text-sm text-slate mt-1">
          {count} {count === 1 ? "produs" : "produse"} în coș
        </p>

        <div className="mt-6 lg:mt-8 grid grid-cols-1 gap-6 lg:gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
          {/* Stânga: formulare */}
          <div className="min-w-0 space-y-4 sm:space-y-6">
            {/* 1. Contact */}
            <section className="tile p-4 sm:p-6">
              <h2 className="font-display text-base sm:text-lg font-bold text-ink">1. Date de contact</h2>
              <div className="mt-4 grid gap-3 sm:gap-4 sm:grid-cols-2">
                <Field label="Prenume" required>
                  <input className={inputCls} value={prenume} onChange={(e) => setPrenume(e.target.value)} autoComplete="given-name" />
                </Field>
                <Field label="Nume" required>
                  <input className={inputCls} value={nume} onChange={(e) => setNume(e.target.value)} autoComplete="family-name" />
                </Field>
                <Field label="Email" required>
                  <input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
                </Field>
                <Field label="Telefon">
                  <input className={inputCls} type="tel" value={telefon} onChange={(e) => setTelefon(e.target.value)} autoComplete="tel" placeholder="07xx xxx xxx" />
                </Field>
              </div>
            </section>

            {/* 2. Livrare */}
            <section className="tile p-4 sm:p-6">
              <h2 className="font-display text-base sm:text-lg font-bold text-ink">2. Livrare</h2>
              <p className="mt-1 font-cta text-xs text-slate">
                Greutate estimată: <span className="font-semibold text-ink">{greutate.toLocaleString("ro-RO")} kg</span>
                {paletizat && " — transportul se face paletizat"}
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {([
                  ...(paletizat
                    ? [{ v: "paletizat" as const, t: "Transport paletizat", d: `Peste 25 kg · +${PRET_PALETIZAT_RON} RON` }]
                    : [{ v: "curier" as const, t: "Curier la adresă", d: "ColetOnline — preț calculat la alegerea curierului" }]),
                  { v: "ridicare" as const, t: "Ridicare din showroom", d: `${SHOWROOM.adresaScurt} · gratuit` },
                ]).map((o) => (
                  <button
                    key={o.v}
                    type="button"
                    onClick={() => setLivrareTip(o.v)}
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      livrareTip === o.v ? "border-primary bg-water-50 ring-2 ring-primary/20" : "border-grout hover:border-primary/50"
                    }`}
                  >
                    <div className="font-cta text-sm font-bold text-ink">{o.t}</div>
                    <div className="mt-0.5 font-cta text-xs text-slate">{o.d}</div>
                  </button>
                ))}
              </div>

              {(livrareTip === "curier" || livrareTip === "paletizat") && (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Field label="Strada și numărul" required>
                      <input className={inputCls} value={adresa} onChange={(e) => setAdresa(e.target.value)} autoComplete="street-address" placeholder="Str. Principală nr. 10" />
                    </Field>
                  </div>
                  <Field label="Bloc / Scară / Etaj">
                    <input className={inputCls} value={bloc} onChange={(e) => setBloc(e.target.value)} placeholder="Bl. 12, Sc. A, Et. 3" />
                  </Field>
                  <Field label="Apartament">
                    <input className={inputCls} value={apartament} onChange={(e) => setApartament(e.target.value)} placeholder="Ap. 45" />
                  </Field>
                  <Field label="Oraș" required>
                    <input className={inputCls} value={oras} onChange={(e) => setOras(e.target.value)} autoComplete="address-level2" />
                  </Field>
                  <Field label="Județ" required>
                    <select className={inputCls} value={judet} onChange={(e) => setJudet(e.target.value)}>
                      <option value="">— Alege județul —</option>
                      {JUDETE.map((j) => (
                        <option key={j.code} value={j.name}>{j.name}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Cod poștal">
                    <input className={inputCls} value={codPostal} onChange={(e) => setCodPostal(e.target.value)} autoComplete="postal-code" placeholder="ex: 010101" />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Observații pentru livrare">
                      <textarea className={inputCls} rows={2} value={notaClient} onChange={(e) => setNotaClient(e.target.value)} placeholder="Ex: sună înainte, interfon defect etc." />
                    </Field>
                  </div>
                </div>
              )}

              {livrareTip === "curier" && (
                <div className="mt-4">
                  <button
                    type="button"
                    disabled={estimareLoading || !adresa.trim() || !oras.trim() || !judet || !codPostal.trim()}
                    onClick={async () => {
                      setEstimareLoading(true);
                      setEstimareError(null);
                      setCurierOptiuni([]);
                      setCurierSelectat(null);
                      try {
                        const res = await fetch("/api/shipping/estimate", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            judet, oras, adresa, bloc, apartament, codPostal, greutate,
                            continut: items?.map((i) => i.name).slice(0, 3).join(", "),
                          }),
                        });
                        const data = await res.json();
                        if (!res.ok || !data.ok) {
                          setEstimareError(data.error ?? "Nu s-a putut calcula livrarea.");
                        } else {
                          const opts = data.options ?? [];
                          setCurierOptiuni(opts);
                          // implicit cel mai ieftin curier (lista e sortata dupa pret)
                          if (opts.length > 0) setCurierSelectat(opts[0].serviceId);
                          if (opts.length === 0) setEstimareError("Niciun curier disponibil pentru această adresă.");
                        }
                      } catch {
                        setEstimareError("Eroare de conexiune la calculul livrării.");
                      } finally {
                        setEstimareLoading(false);
                      }
                    }}
                    className="btn-pill px-6 py-3 text-sm border border-primary text-primary-deep hover:bg-water-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {estimareLoading ? "Se calculează…" : curierOptiuni.length ? "Recalculează livrarea" : "Calculează livrarea"}
                  </button>
                  {!codPostal.trim() && (
                    <p className="mt-2 font-cta text-xs text-slate">Completează codul poștal pentru a vedea prețurile curierilor.</p>
                  )}

                  {estimareError && (
                    <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 font-cta text-sm text-amber-900">
                      {estimareError}
                    </div>
                  )}

                  {curierOptiuni.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {curierOptiuni.map((o) => (
                        <button
                          key={o.serviceId}
                          type="button"
                          onClick={() => setCurierSelectat(o.serviceId)}
                          className={`flex w-full items-center justify-between gap-2 rounded-xl border p-3 sm:p-4 text-left transition-colors ${
                            curierSelectat === o.serviceId ? "border-primary bg-water-50 ring-2 ring-primary/20" : "border-grout hover:border-primary/50"
                          }`}
                        >
                          <span className="min-w-0 flex-1">
                            <span className="block font-cta text-xs sm:text-sm font-bold text-ink truncate">{o.courierName} — {o.serviceName}</span>
                            <span className="block font-cta text-[10px] sm:text-xs text-slate">Livrare la adresa indicată</span>
                          </span>
                          <span className="font-cta text-xs sm:text-sm font-bold text-ink whitespace-nowrap shrink-0">
                            {fmt(o.price)}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* 3. Facturare */}
            <section className="tile p-4 sm:p-6">
              <h2 className="font-display text-base sm:text-lg font-bold text-ink">3. Facturare</h2>
              <label className="mt-4 flex items-center gap-2.5 font-cta text-sm text-ink cursor-pointer">
                <input type="checkbox" checked={peFirma} onChange={(e) => setPeFirma(e.target.checked)} className="h-4 w-4 rounded border-grout accent-primary" />
                Factură pe firmă
              </label>

              {peFirma ? (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Field label="Denumire firmă" required>
                      <input className={inputCls} value={fDenumire} onChange={(e) => setFDenumire(e.target.value)} />
                    </Field>
                  </div>
                  <Field label="CUI" required>
                    <input className={inputCls} value={fCui} onChange={(e) => setFCui(e.target.value)} />
                  </Field>
                  <Field label="Nr. Reg. Com.">
                    <input className={inputCls} value={fRegComert} onChange={(e) => setFRegComert(e.target.value)} />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Adresa firmei">
                      <input className={inputCls} value={fAdresa} onChange={(e) => setFAdresa(e.target.value)} />
                    </Field>
                  </div>
                  <Field label="Județ">
                    <input className={inputCls} value={fJudet} onChange={(e) => setFJudet(e.target.value)} />
                  </Field>
                  <Field label="Cod poștal">
                    <input className={inputCls} value={fCodPostal} onChange={(e) => setFCodPostal(e.target.value)} />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="IBAN (opțional)">
                      <input className={inputCls} value={fIban} onChange={(e) => setFIban(e.target.value)} placeholder="ROxx ..." />
                    </Field>
                  </div>
                </div>
              ) : (
                <p className="mt-2 font-cta text-xs text-slate">Factură va fi emisă pe datele de contact de mai sus.</p>
              )}
            </section>

            {/* 4. Plată */}
            <section className="tile p-4 sm:p-6">
              <h2 className="font-display text-base sm:text-lg font-bold text-ink">4. Metodă de plată</h2>
              <div className="mt-4 space-y-3">
                {([
                  { v: "card" as const, t: "Card bancar", d: "Plată online securizată prin Plati.online (Visa / Mastercard)" },
                  { v: "ramburs" as const, t: "Ramburs la livrare", d: livrareTip === "ridicare" ? "Disponibil doar pentru livrare curier" : "Plătești curierului când primești coletul" },
                ]).filter((o) => !(o.v === "ramburs" && livrareTip === "ridicare")).map((o) => (
                  <button
                    key={o.v}
                    type="button"
                    onClick={() => setPlata(o.v)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition-colors ${
                      plata === o.v ? "border-primary bg-water-50 ring-2 ring-primary/20" : "border-grout hover:border-primary/50"
                    }`}
                  >
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${plata === o.v ? "border-primary" : "border-grout"}`}>
                      {plata === o.v && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
                    </span>
                    <span>
                      <span className="block font-cta text-sm font-bold text-ink">{o.t}</span>
                      <span className="block font-cta text-xs text-slate">{o.d}</span>
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* 5. Cont opțional */}
            <section className="tile p-4 sm:p-6">
              <h2 className="font-display text-base sm:text-lg font-bold text-ink">5. Cont (opțional)</h2>
              <label className="mt-4 flex items-center gap-2.5 font-cta text-sm text-ink cursor-pointer">
                <input type="checkbox" checked={creeazaCont} onChange={(e) => setCreeazaCont(e.target.checked)} className="h-4 w-4 rounded border-grout accent-primary" />
                Creează-mi un cont pentru a-mi urmări comenzile
              </label>
              {creeazaCont && (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label="Parolă" required>
                    <input className={inputCls} type="password" value={parola} onChange={(e) => setParola(e.target.value)} autoComplete="new-password" minLength={8} />
                  </Field>
                  <Field label="Confirmă parola" required>
                    <input className={inputCls} type="password" value={parola2} onChange={(e) => setParola2(e.target.value)} autoComplete="new-password" />
                  </Field>
                </div>
              )}
            </section>

            {/* GDPR */}
            <label className="flex items-start gap-2.5 font-cta text-xs text-slate cursor-pointer">
              <input type="checkbox" checked={gdpr} onChange={(e) => setGdpr(e.target.checked)} className="mt-0.5 h-4 w-4 rounded border-grout accent-primary" />
              <span>
                Sunt de acord cu prelucrarea datelor personale conform{" "}
                <Link href="/politica-confidentialitate" className="text-primary-deep underline">Politicii de confidențialitate</Link>{" "}
                și cu <Link href="/termeni-si-conditii" className="text-primary-deep underline">Termenii și condițiile</Link>.
              </span>
            </label>

            {error && (
              <div className="rounded-lg border border-sale/30 bg-sale/10 px-4 py-3 font-cta text-sm text-sale">{error}</div>
            )}
          </div>

          {/* Dreapta: sumar */}
          <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <div className="tile p-4 sm:p-6">
              <h2 className="font-display text-lg font-bold text-ink">Comanda ta</h2>
              <ul className="mt-4 max-h-60 sm:max-h-72 space-y-3 overflow-y-auto pr-1">
                {items.map((i) => {
                  const qty = i.qty ?? 1;
                  return (
                    <li key={i.id} className="flex items-center gap-2 sm:gap-3">
                      <div className="relative h-12 w-12 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-lg border border-grout bg-water-50">
                        {i.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={i.image} alt={i.name} className="absolute inset-0 h-full w-full object-contain p-1" />
                        ) : null}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-cta text-xs font-semibold text-ink">{i.name}</div>
                        <div className="font-cta text-xs text-slate">{qty} × {fmt(i.price)}</div>
                      </div>
                      <div className="font-cta text-xs font-bold text-ink whitespace-nowrap">{fmt(i.price * qty)}</div>
                    </li>
                  );
                })}
              </ul>
              <dl className="mt-5 space-y-2 border-t border-grout pt-4 font-cta text-sm">
                <div className="flex justify-between text-slate">
                  <dt>Subtotal</dt>
                  <dd>{fmt(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-slate">
                  <dt>Livrare</dt>
                  <dd>
                    {livrareTip === "ridicare"
                      ? "Gratuit"
                      : livrareTip === "curier" && curierSelectat == null
                        ? "Se calculează"
                        : fmt(costLivrare)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-grout pt-3 text-base font-bold text-ink">
                  <dt>Total</dt>
                  <dd>{fmt(total)}</dd>
                </div>
              </dl>
              <button
                type="submit"
                disabled={submitting}
                className="btn-pill btn-primary mt-5 w-full py-4 text-sm disabled:opacity-60"
              >
                {submitting ? "Se procesează…" : `Confirmă comanda · ${fmt(total)}`}
              </button>
              <p className="mt-3 text-center font-cta text-[11px] text-slate">
                Plată securizată · Datele tale sunt protejate
              </p>
            </div>
          </aside>
        </div>
      </div>
    </form>
  );
}
