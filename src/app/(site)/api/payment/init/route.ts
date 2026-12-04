import { getPayload } from "payload";
import config from "@payload-config";
import { NextResponse } from "next/server";
import { platiAuth, type PlatiAuthRequest } from "@/lib/plati";

function baseUrl(req: Request): string {
  return (process.env.SITE_URL ?? new URL(req.url).origin).replace(/\/$/, "");
}

export async function POST(req: Request) {
  try {
    const { numarComanda } = await req.json();
    if (!numarComanda) {
      return NextResponse.json({ ok: false, error: "numarComanda lipsă" }, { status: 400 });
    }

    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: "comenzi",
      where: { numarComanda: { equals: String(numarComanda) } },
      limit: 1,
    });
    const comanda = docs[0];
    if (!comanda) {
      return NextResponse.json({ ok: false, error: "Comanda nu există" }, { status: 404 });
    }
    if (comanda.plata !== "card") {
      return NextResponse.json({ ok: false, error: "Comanda nu este cu plată card" }, { status: 400 });
    }

    const numeComplet = String(comanda.nume).trim();
    const sp = numeComplet.split(/\s+/);
    const firstName = sp[0] ?? "";
    const lastName = sp.slice(1).join(" ") || firstName;

    const livrare = (comanda.livrare ?? {}) as Record<string, string | undefined>;
    const facturare = (comanda.facturare ?? {}) as Record<string, string | undefined>;

    // Adresa de livrare
    const adresaParts = [livrare.adresa, livrare.bloc, livrare.apartament].filter(Boolean);
    const oras = livrare.oras ?? "";
    const judet = livrare.judet ?? "";

    const items = (comanda.produse as Array<{ name: string; qty: number; total: number; price: number }>) ?? [];
    const isCompany = Boolean(facturare.peFirma ?? facturare.pe_firma);

    const authReq: PlatiAuthRequest = {
      orderNumber: String(comanda.numarComanda),
      amount: Number(comanda.total),
      currency: "RON",
      language: "RO",
      orderString: `Comanda ${comanda.numarComanda} Aquapiscine`,
      contact: {
        email: String(comanda.email),
        phone: String(comanda.telefon ?? ""),
        firstName,
        lastName,
      },
      invoice: {
        company: isCompany ? facturare.denumire : undefined,
        cui: isCompany ? facturare.cui : undefined,
        regCom: isCompany ? facturare.registruComert : undefined,
        zip: facturare.codPostal ?? livrare.codPostal,
        country: "Romania",
        state: judet || undefined,
        city: oras || undefined,
        address: isCompany && facturare.adresa ? facturare.adresa : adresaParts.join(", ") || undefined,
        email: String(comanda.email),
      },
      shipping:
        livrare.tip === "curier"
          ? {
              sameAsCustomer: 0,
              zip: livrare.codPostal,
              country: "Romania",
              state: judet || undefined,
              city: oras || undefined,
              address: adresaParts.join(", ") || undefined,
            }
          : undefined,
      relayResponseUrl: `${baseUrl(req)}/api/payment/confirm`,
      relayMethod: "PTOR",
      postDeclined: true,
      items: items.map((i) => ({
        name: i.name,
        qty: i.qty,
        // preț fără TVA: total include TVA 21% → itemprice = price/1.21, vat = price - price/1.21 per bucată
        itemprice: Math.round((i.price / 1.21) * 100) / 100,
        vat: Math.round((i.price - i.price / 1.21) * 100) / 100,
      })),
      shippingCart:
        Number(comanda.costLivrare) > 0
          ? { name: "Livrare", price: Number(comanda.costLivrare), vat: Math.round((Number(comanda.costLivrare) / 6) * 100) / 100 }
          : undefined,
    };

    const result = await platiAuth(authReq);
    if (!result.ok) {
      console.error("[payment/init] PO error:", result.errorReason, result.raw);
      return NextResponse.json(
        { ok: false, error: result.errorReason ?? "PlatiOnline a refuzat tranzacția" },
        { status: 502 }
      );
    }

    // salvăm X_TRANS_ID pe comandă pentru reconciliere
    await payload.update({
      collection: "comenzi",
      id: comanda.id,
      data: { notaClient: `${comanda.notaClient ?? ""}\n[PO] trans_id=${result.transId}`.trim() },
    });

    return NextResponse.json({ ok: true, redirectUrl: result.redirectUrl });
  } catch (err) {
    console.error("[payment/init]", err);
    return NextResponse.json({ ok: false, error: "Eroare la inițializarea plății" }, { status: 500 });
  }
}
