import { getPayload } from "payload";
import config from "@payload-config";
import { NextResponse } from "next/server";
import { hashParola, seteazaSesiune } from "@/lib/clientAuth";
import { getSql } from "@/lib/db";
import { estimatePrices, coletContent, type ColetAddress } from "@/lib/coleteonline";
import { JUDETE, sectorBucuresti } from "@/lib/judete";
import { greutateColet, estePaletizat, greutateUnitara, PRET_PALETIZAT_RON } from "@/lib/livrare";

const SENDER_COLET: ColetAddress = {
  countryCode: "RO",
  postalCode: "077090",
  city: "Domnești",
  county: "Ilfov",
  countyCode: "IF",
  street: "București-Domnești",
  number: "46",
};

function splitStreet(adresa: string): { street: string; number: string } {
  const cleaned = adresa
    .trim()
    .replace(/^(str\.?|strada|șos\.?|sos\.?|bd\.?|bulevardul|calea)\s+/i, "")
    .replace(/\s+/g, " ");
  const m = cleaned.match(/^(.*?)\s*(?:nr\.?|no\.?|numar(?:ul)?)\s*([0-9]+[a-zA-Z]?)\s*$/i);
  if (m) return { street: m[1].trim() || cleaned, number: m[2] };
  const trailing = cleaned.match(/^(.*)\s+([0-9]+[a-zA-Z]?)$/);
  if (trailing && trailing[1].length > 2) return { street: trailing[1].trim(), number: trailing[2] };
  return { street: cleaned, number: "1" };
}

// Re-estimeaza la ColetOnline si intoarce pretul pentru serviceId-ul ales
async function pretCurier(
  livrare: Record<string, unknown>,
  greutate: number,
  items: Array<{ name: string; qty: number }>,
): Promise<{ ok: boolean; pret?: number; curier?: string; error?: string }> {
  const judet = JUDETE.find((j) => j.name === livrare.judet);
  if (!judet) return { ok: false, error: "Județ invalid" };

  let county = judet.name;
  let countyCode = judet.code;
  if (judet.code === "B") {
    const sector = sectorBucuresti(String(livrare.codPostal ?? ""));
    if (!sector) return { ok: false, error: "Pentru București, codul poștal trebuie să înceapă cu 01–06." };
    county = sector.county;
    countyCode = sector.countyCode;
  }

  const { street, number } = splitStreet(String(livrare.adresa));
  const recipient: ColetAddress = {
    countryCode: "RO",
    postalCode: String(livrare.codPostal ?? "").trim(),
    city: String(livrare.oras ?? "").trim(),
    county,
    countyCode,
    street,
    number,
    building: livrare.bloc ? String(livrare.bloc) : undefined,
    apartment: livrare.apartament ? String(livrare.apartament) : undefined,
  };

  const result = await estimatePrices({
    sender: SENDER_COLET,
    recipient,
    packages: [{ weight: Math.max(0.1, greutate), width: 30, height: 20, length: 40 }],
    content: coletContent(items),
  });
  if (!result.ok) return { ok: false, error: result.error };

  const serviceId = Number(livrare.serviceId);
  const opt = result.options.find((o) => o.serviceId === serviceId);
  if (!opt) return { ok: false, error: "Serviciul de curierat ales nu mai este disponibil. Reîncearcă." };
  return { ok: true, pret: opt.price, curier: `${opt.courierName} — ${opt.serviceName}` };
}

async function numarComanda(payload: Awaited<ReturnType<typeof getPayload>>): Promise<string> {
  const an = new Date().getFullYear();
  const { totalDocs } = await payload.count({ collection: "comenzi" });
  // găsește primul număr liber (robust față de comenzi șterse/duplicate)
  for (let i = 1; i <= 200; i++) {
    const candidate = `AQ-${an}-${String(totalDocs + i).padStart(4, "0")}`;
    const { docs } = await payload.find({
      collection: "comenzi",
      where: { numarComanda: { equals: candidate } },
      limit: 1,
    });
    if (docs.length === 0) return candidate;
  }
  // fallback: suffix temporal
  return `AQ-${an}-${Date.now().toString(36).toUpperCase()}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { produse, contact, livrare, facturare, plata, notaClient, creeazaCont, parola } = body ?? {};

    if (!Array.isArray(produse) || produse.length === 0) {
      return NextResponse.json({ ok: false, error: "Coșul este gol" }, { status: 400 });
    }
    if (!contact?.nume || !contact?.email) {
      return NextResponse.json({ ok: false, error: "Numele și emailul sunt obligatorii" }, { status: 400 });
    }
    if (livrare?.tip !== "curier" && livrare?.tip !== "ridicare" && livrare?.tip !== "paletizat") {
      return NextResponse.json({ ok: false, error: "Tip de livrare invalid" }, { status: 400 });
    }
    if ((livrare.tip === "curier" || livrare.tip === "paletizat") && (!livrare.adresa || !livrare.oras)) {
      return NextResponse.json({ ok: false, error: "Adresa de livrare este incompletă" }, { status: 400 });
    }
    if (livrare.tip === "curier" && !livrare.serviceId) {
      return NextResponse.json({ ok: false, error: "Alege un curier pentru livrare" }, { status: 400 });
    }

    // Normalizeaza produsele (qty int, pret numeric)
    const items = produse.map((p: Record<string, unknown>) => {
      const qty = Math.max(1, Math.min(99, Math.floor(Number(p.qty) || 1)));
      const price = Math.max(0, Number(p.price) || 0);
      return {
        id: Number(p.id) || 0,
        sku: String(p.sku ?? ""),
        name: String(p.name ?? ""),
        price,
        qty,
        total: Math.round(price * qty * 100) / 100,
      };
    });

    // Pretul real + greutatea reala din DB — clientul nu e sursa de adevar
    // (produsele vandute la pachet, ex. liner = rola, se inmultesc cu pack_m2)
    const sql = getSql();
    const ids = items.map((i: { id: number }) => i.id).filter((id: number) => id > 0);
    const prodRows = ids.length
      ? ((await sql`SELECT id, price, sale_price, weight, pack_unit, pack_m2 FROM products WHERE id = ANY(${ids})`) as Array<{
          id: number;
          price: number | null;
          sale_price: number | null;
          weight: number | null;
          pack_unit: string | null;
          pack_m2: number | null;
        }>)
      : [];
    const prodMap = new Map(prodRows.map((r) => [r.id, r]));

    for (const i of items) {
      const r = prodMap.get(i.id);
      if (!r) continue;
      const base = r.sale_price ?? r.price;
      if (base == null) continue;
      const unit =
        r.pack_unit === "rola" && r.pack_m2 && r.pack_m2 > 0
          ? Math.round(Number(base) * Number(r.pack_m2) * 100) / 100
          : Number(base);
      i.price = unit;
      i.total = Math.round(unit * i.qty * 100) / 100;
    }
    const subtotalFinal = Math.round(items.reduce((s: number, i: { total: number }) => s + i.total, 0) * 100) / 100;

    const weightMap = new Map(
      prodRows.map((r) => [r.id, greutateUnitara(r.weight, r.pack_unit, r.pack_m2)]),
    );
    const greutate = greutateColet(items.map((i: { id: number; qty: number }) => ({ weight: weightMap.get(i.id) ?? null, qty: i.qty })));

    if (livrare.tip === "curier" && estePaletizat(greutate)) {
      return NextResponse.json({ ok: false, error: "Comanda depășește 25 kg — transportul se face paletizat (+250 RON)." }, { status: 400 });
    }
    if (livrare.tip === "paletizat" && !estePaletizat(greutate)) {
      return NextResponse.json({ ok: false, error: "Transportul paletizat este disponibil doar pentru comenzi peste 25 kg." }, { status: 400 });
    }

    // Cost livrare — server-side, nu din client
    let costLivrareFinal = 0;
    let curierNume: string | undefined;

    if (livrare.tip === "paletizat") {
      costLivrareFinal = PRET_PALETIZAT_RON;
    } else if (livrare.tip === "curier") {
      const pret = await pretCurier(livrare, greutate, items);
      if (!pret.ok) {
        return NextResponse.json({ ok: false, error: pret.error ?? "Nu s-a putut calcula livrarea. Verifică adresa." }, { status: 400 });
      }
      costLivrareFinal = Math.round(pret.pret! * 100) / 100;
      curierNume = pret.curier;
    }

    const total = Math.round((subtotalFinal + costLivrareFinal) * 100) / 100;

    const payload = await getPayload({ config });

    // Client opțional
    let clientId: number | null = null;
    if (creeazaCont && parola && typeof parola === "string" && parola.length >= 8) {
      const existent = await payload.find({
        collection: "clienti",
        where: { email: { equals: contact.email } },
        limit: 1,
      });
      if (existent.docs.length > 0) {
        clientId = Number(existent.docs[0].id);
      } else {
        const doc = await payload.create({
          collection: "clienti",
          data: {
            nume: `${contact.prenume ?? ""} ${contact.nume}`.trim() || contact.nume,
            email: contact.email,
            telefon: contact.telefon,
            parolaHash: hashParola(parola),
            adresaImplicita: {
              adresa: livrare.adresa,
              bloc: livrare.bloc,
              apartament: livrare.apartament,
              oras: livrare.oras,
              judet: livrare.judet,
              codPostal: livrare.codPostal,
            },
            facturare: facturare?.peFirma
              ? {
                  peFirma: true,
                  denumire: facturare.denumire,
                  cui: facturare.cui,
                  adresa: facturare.adresa,
                  judet: facturare.judet,
                  codPostal: facturare.codPostal,
                  registruComert: facturare.registruComert,
                  iban: facturare.iban,
                }
              : { peFirma: false },
          },
        });
        clientId = Number(doc.id);
        await seteazaSesiune(Number(doc.id));
      }
    }

    const numar = await numarComanda(payload);
    const comanda = await payload.create({
      collection: "comenzi",
      data: {
        numarComanda: numar,
        client: clientId ?? undefined,
        nume: `${contact.prenume ?? ""} ${contact.nume}`.trim() || contact.nume,
        email: contact.email,
        telefon: contact.telefon,
        produse: items,
        subtotal: subtotalFinal,
        costLivrare: costLivrareFinal,
        total,
        livrare: {
          tip: livrare.tip,
          adresa: livrare.adresa,
          bloc: livrare.bloc,
          apartament: livrare.apartament,
          oras: livrare.oras,
          judet: livrare.judet,
          codPostal: livrare.codPostal,
          serviceId: livrare.serviceId ? Number(livrare.serviceId) : undefined,
          curier: curierNume,
          greutate,
        },
        facturare: facturare?.peFirma
          ? {
              peFirma: true,
              denumire: facturare.denumire,
              cui: facturare.cui,
              adresa: facturare.adresa,
              judet: facturare.judet,
              codPostal: facturare.codPostal,
              registruComert: facturare.registruComert,
              iban: facturare.iban,
            }
          : { peFirma: false },
        plata: ["card", "transfer", "ramburs"].includes(plata) ? plata : "card",
        statusComanda: plata === "ramburs" ? "in-procesare" : "asteptare-plata",
        notaClient: notaClient ? String(notaClient).slice(0, 1000) : undefined,
      },
    });

    return NextResponse.json({ ok: true, numarComanda: comanda.numarComanda });
  } catch (err) {
    console.error("[command]", err);
    return NextResponse.json({ ok: false, error: "Eroare la salvarea comenzii" }, { status: 500 });
  }
}
