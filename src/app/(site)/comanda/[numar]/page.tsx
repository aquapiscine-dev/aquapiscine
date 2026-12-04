import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";
import { SHOWROOM } from "@/lib/site";

export const dynamic = "force-dynamic";

const fmt = (n: number) =>
  `${n.toLocaleString("ro-RO", { minimumFractionDigits: 2 })} RON`;

const statusPlata: Record<string, { label: string; cls: string }> = {
  neplatita: { label: "Neplătită", cls: "bg-grout/40 text-slate" },
  platita: { label: "Plătită", cls: "bg-green-100 text-green-800" },
  esuata: { label: "Plată eșuată", cls: "bg-sale/10 text-sale" },
  rambursata: { label: "Rambursată", cls: "bg-grout/40 text-slate" },
};

export async function generateMetadata({ params }: { params: Promise<{ numar: string }> }): Promise<Metadata> {
  const { numar } = await params;
  return { title: `Comanda ${numar}` };
}

export default async function ComandaPage({ params }: { params: Promise<{ numar: string }> }) {
  const { numar } = await params;
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "comenzi",
    where: { numarComanda: { equals: numar } },
    limit: 1,
  });
  const c = docs[0];
  if (!c) notFound();

  const items = (c.produse as Array<{ name: string; qty: number; total: number }>) ?? [];
  const plata = statusPlata[c.statusPlata as string] ?? statusPlata.neplatita;
  const livrare = c.livrare as { tip?: string; adresa?: string; bloc?: string; apartament?: string; oras?: string; judet?: string; codPostal?: string; curier?: string; greutate?: number } | undefined;
  const adresaCurier = [livrare?.adresa, livrare?.bloc, livrare?.apartament].filter(Boolean).join(", ");
  const localitate = [livrare?.oras, livrare?.judet, livrare?.codPostal].filter(Boolean).join(", ");

  return (
    <div className="depth-bg min-h-screen">
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="tile-legend">Comanda ta</div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-3xl font-bold text-ink">{c.numarComanda}</h1>
          <span className={`rounded-full px-4 py-1.5 font-cta text-sm font-semibold ${plata.cls}`}>{plata.label}</span>
        </div>
        <p className="mt-2 font-cta text-sm text-slate">
          {new Date(c.createdAt as string).toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })}
        </p>

        {c.statusPlata === "neplatita" && c.plata === "card" && (
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 font-cta text-sm text-amber-900">
            Plata nu a fost confirmată încă. Dacă ai renunțat la plată, poți reîncerca din contul tău.
          </div>
        )}
        {c.statusPlata === "esuata" && (
          <div className="mt-6 rounded-xl border border-sale/30 bg-sale/10 p-4 font-cta text-sm text-sale">
            Plata a fost respinsă sau anulată. Contactează-ne dacă ai nevoie de ajutor.
          </div>
        )}

        <div className="tile mt-8 p-6">
          <h2 className="font-display text-lg font-bold text-ink">Produse</h2>
          <ul className="mt-4 divide-y divide-grout">
            {items.map((i, idx) => (
              <li key={idx} className="flex justify-between py-3 font-cta text-sm">
                <span className="text-ink">{i.qty}× {i.name}</span>
                <span className="font-semibold text-ink whitespace-nowrap">{fmt(i.total)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-grout pt-4 font-cta text-sm">
            <div className="flex justify-between text-slate"><dt>Subtotal</dt><dd>{fmt(Number(c.subtotal))}</dd></div>
            <div className="flex justify-between text-slate"><dt>Livrare</dt><dd>{Number(c.costLivrare) === 0 ? "Gratuit" : fmt(Number(c.costLivrare))}</dd></div>
            <div className="flex justify-between text-base font-bold text-ink border-t border-grout pt-3"><dt>Total</dt><dd>{fmt(Number(c.total))}</dd></div>
          </dl>
        </div>

        {livrare?.tip === "ridicare" && (
          <div className="tile mt-6 p-6">
            <h2 className="font-display text-lg font-bold text-ink">Ridicare din showroom</h2>
            <p className="mt-2 font-cta text-sm text-slate">{SHOWROOM.adresa}</p>
            <a
              href={SHOWROOM.harta}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex font-cta text-sm font-semibold text-primary hover:underline"
            >
              Vezi pe hartă →
            </a>
          </div>
        )}
        {(livrare?.tip === "curier" || livrare?.tip === "paletizat") && adresaCurier && (
          <div className="tile mt-6 p-6">
            <h2 className="font-display text-lg font-bold text-ink">
              {livrare.tip === "paletizat" ? "Transport paletizat" : "Livrare curier"}
            </h2>
            <p className="mt-2 font-cta text-sm text-slate">{[adresaCurier, localitate].filter(Boolean).join(", ")}</p>
            <div className="mt-2 space-y-1 font-cta text-xs text-slate">
              {livrare.curier && <p>Curier: <span className="font-semibold text-ink">{livrare.curier}</span></p>}
              {livrare.greutate != null && <p>Greutate: {livrare.greutate} kg</p>}
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/produse" className="btn-pill btn-primary px-8 py-3.5 text-sm">Continuă cumpărăturile</Link>
          <Link href="/cont" className="btn-pill px-8 py-3.5 text-sm border border-grout text-ink hover:border-primary">Contul meu</Link>
        </div>
      </div>
    </div>
  );
}
