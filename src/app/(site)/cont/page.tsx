import type { Metadata } from "next";
import Link from "next/link";
import { getPayload } from "payload";
import config from "@payload-config";
import { clientCurentId } from "@/lib/clientAuth";
import { ContAuth } from "./ContAuth";
import { LogoutButton } from "./LogoutButton";

export const metadata: Metadata = { title: "Contul meu" };
export const dynamic = "force-dynamic";

const fmt = (n: number) =>
  `${n.toLocaleString("ro-RO", { minimumFractionDigits: 2 })} RON`;

export default async function ContPage() {
  const id = await clientCurentId();

  if (!id) {
    return (
      <div className="depth-bg min-h-screen">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink">Contul meu</h1>
          <p className="font-cta text-sm text-slate mt-1">Autentifică-te sau creează-ți un cont gratuit.</p>
          <div className="mt-8">
            <ContAuth />
          </div>
        </div>
      </div>
    );
  }

  const payload = await getPayload({ config });
  const client = await payload.findByID({ collection: "clienti", id }).catch(() => null);
  const { docs: comenzi } = await payload.find({
    collection: "comenzi",
    where: { client: { equals: id } },
    sort: "-createdAt",
    limit: 20,
  });

  if (!client) {
    return (
      <div className="depth-bg min-h-screen">
        <div className="mx-auto max-w-md px-4 py-20 text-center">
          <h1 className="font-display text-3xl font-bold text-ink">Sesiune invalidă</h1>
          <Link href="/cont" className="btn-pill btn-primary mt-8 inline-flex px-8 py-3.5 text-sm">Reîncearcă</Link>
        </div>
      </div>
    );
  }

  const statusLabel: Record<string, string> = {
    "asteptare-plata": "În așteptare plată",
    "plătită": "Plătită",
    "in-procesare": "În procesare",
    "expediata": "Expediată",
    "livrata": "Livrată",
    "anulata": "Anulată",
  };

  return (
    <div className="depth-bg min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-ink">Bună, {client.nume}!</h1>
            <p className="font-cta text-sm text-slate mt-1">{client.email}{client.telefon ? ` · ${client.telefon}` : ""}</p>
          </div>
          <LogoutButton />
        </div>

        {/* Date cont */}
        <section className="tile mt-8 p-6">
          <h2 className="font-display text-lg font-bold text-ink">Datele contului</h2>
          <dl className="mt-4 grid gap-3 font-cta text-sm sm:grid-cols-2">
            {client.adresaImplicita?.oras && (
              <div>
                <dt className="text-xs uppercase tracking-wide text-slate">Oraș</dt>
                <dd className="text-ink">{client.adresaImplicita.oras}{client.adresaImplicita.judet ? `, ${client.adresaImplicita.judet}` : ""}</dd>
              </div>
            )}
            {client.facturare?.peFirma && client.facturare.denumire && (
              <div>
                <dt className="text-xs uppercase tracking-wide text-slate">Firmă</dt>
                <dd className="text-ink">{client.facturare.denumire} · CUI {client.facturare.cui}</dd>
              </div>
            )}
          </dl>
        </section>

        {/* Comenzi */}
        <section className="mt-8">
          <h2 className="font-display text-lg font-bold text-ink">Comenzile mele</h2>
          {comenzi.length === 0 ? (
            <div className="tile mt-4 p-8 text-center">
              <p className="font-cta text-sm text-slate">Nu ai nicio comandă încă.</p>
              <Link href="/produse" className="btn-pill btn-primary mt-4 inline-flex px-6 py-3 text-sm">Continuă cumpărăturile</Link>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {comenzi.map((c) => {
                const items = (c.produse as Array<{ name: string; qty: number; total: number }>) ?? [];
                return (
                  <div key={c.id} className="tile p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-cta text-sm font-bold text-ink">{c.numarComanda}</div>
                      <div className="flex items-center gap-3">
                        <span className="rounded-full bg-water-100 px-3 py-1 font-cta text-xs font-semibold text-primary-deep">
                          {statusLabel[c.statusComanda as string] ?? c.statusComanda}
                        </span>
                        <span className="font-cta text-sm font-bold text-ink">{fmt(c.total as number)}</span>
                      </div>
                    </div>
                    <div className="mt-2 font-cta text-xs text-slate">
                      {new Date(c.createdAt as string).toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })}
                      {" · "}{items.reduce((s, i) => s + i.qty, 0)} produse
                      {c.plata === "transfer" ? " · transfer" : c.plata === "ramburs" ? " · ramburs" : " · card"}
                    </div>
                    <ul className="mt-3 space-y-1 border-t border-grout pt-3">
                      {items.slice(0, 3).map((i, idx) => (
                        <li key={idx} className="flex justify-between font-cta text-xs text-slate">
                          <span className="truncate pr-4">{i.qty}× {i.name}</span>
                          <span className="whitespace-nowrap">{fmt(i.total)}</span>
                        </li>
                      ))}
                      {items.length > 3 && (
                        <li className="font-cta text-xs text-slate">… și încă {items.length - 3} produse</li>
                      )}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

