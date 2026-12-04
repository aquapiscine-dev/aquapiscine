import type { Payload } from "payload";
import { createColet, coletContent, type ColetAddress } from "@/lib/coleteonline";
import { JUDETE, sectorBucuresti } from "@/lib/judete";
import { SHOWROOM } from "@/lib/site";

const SENDER: ColetAddress = {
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

type ComandaLivrare = {
  tip?: string;
  adresa?: string;
  bloc?: string;
  apartament?: string;
  oras?: string;
  judet?: string;
  codPostal?: string;
  serviceId?: number;
  greutate?: number;
  awb?: string;
};

// Creeaza coletul ColetOnline pentru o comanda (daca e curier + are serviceId + nu are AWB inca)
export async function creeazaColetDacaEsteCazul(payload: Payload, comandaId: number | string): Promise<{ ok: boolean; awb?: string; error?: string }> {
  const comanda = await payload.findByID({ collection: "comenzi", id: comandaId, depth: 0 });
  if (!comanda) return { ok: false, error: "Comandă negăsită" };

  const livrare = (comanda.livrare ?? {}) as ComandaLivrare;
  if (livrare.tip !== "curier") return { ok: false, error: "Nu e livrare curier" };
  if (livrare.awb) return { ok: true, awb: livrare.awb };
  if (!livrare.serviceId || !livrare.adresa || !livrare.oras || !livrare.judet) {
    return { ok: false, error: "Comanda nu are date complete pentru curier" };
  }

  const judet = JUDETE.find((j) => j.name === livrare.judet);
  if (!judet) return { ok: false, error: "Județ invalid" };

  let county = judet.name;
  let countyCode = judet.code;
  if (judet.code === "B") {
    const sector = sectorBucuresti(String(livrare.codPostal ?? ""));
    if (!sector) return { ok: false, error: "Sector București nedeterminat" };
    county = sector.county;
    countyCode = sector.countyCode;
  }

  const { street, number } = splitStreet(livrare.adresa);
  const recipient: ColetAddress = {
    countryCode: "RO",
    postalCode: String(livrare.codPostal ?? "").trim(),
    city: String(livrare.oras).trim(),
    county,
    countyCode,
    street,
    number,
    building: livrare.bloc || undefined,
    apartment: livrare.apartament || undefined,
  };

  const kg = Math.max(0.1, Number(livrare.greutate) || 1);
  const items = (comanda.produse as Array<{ name?: string }>) ?? [];

  const result = await createColet({
    sender: SENDER,
    recipient,
    recipientContact: {
      name: String(comanda.nume ?? "Client"),
      phone: comanda.telefon ? String(comanda.telefon) : undefined,
      email: comanda.email ? String(comanda.email) : undefined,
    },
    serviceId: Number(livrare.serviceId),
    packages: [{ weight: kg, width: 30, height: 20, length: 40 }],
    content: coletContent(items),
  });

  if (!result.ok) {
    console.error(`[colet] ${comanda.numarComanda}:`, result.error);
    await payload
      .update({
        collection: "comenzi",
        id: comanda.id,
        data: { livrare: { ...livrare, coletStatus: `esuat: ${String(result.error ?? "").slice(0, 120)}` } },
      })
      .catch(() => {});
    return { ok: false, error: result.error };
  }

  await payload.update({
    collection: "comenzi",
    id: comanda.id,
    data: {
      livrare: {
        ...livrare,
        awb: result.awb,
        coletStatus: "creat",
      },
    },
  });
  console.log(`[colet] ${comanda.numarComanda}: AWB ${result.awb} (${result.courierName} — ${result.serviceName})`);
  return { ok: true, awb: result.awb };
}
