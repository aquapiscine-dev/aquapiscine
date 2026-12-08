import { NextResponse } from "next/server";
import { estimatePrices, coletContent, type ColetAddress } from "@/lib/coleteonline";
import { JUDETE, sectorBucuresti } from "@/lib/judete";
import { SHOWROOM } from "@/lib/site";

// POST /api/shipping/estimate
// Body: { judet, oras, adresa, bloc, apartament, codPostal, greutate, continut? }
// Returneaza un singur pret: cel mai mare tarif dintre curierii ColetOnline disponibili
// (clientul nu alege curierul — AWB-ul se creeaza manual in backend).

const SENDER: ColetAddress = {
  countryCode: "RO",
  postalCode: "077090",
  city: "Domnești",
  county: "Ilfov",
  countyCode: "IF",
  street: "București-Domnești",
  number: "46",
};

// "Str. Principala nr. 10" -> { street: "Principala", number: "10" }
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

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { judet, oras, adresa, bloc, apartament, codPostal, greutate, continut } = body ?? {};
    const content = typeof continut === "string" && continut.trim().length >= 2 ? continut.trim().slice(0, 50) : "Produse";

    if (!judet || !oras || !adresa || !codPostal) {
      return NextResponse.json({ ok: false, error: "Completează adresa completă pentru estimare." }, { status: 400 });
    }
    const judetInfo = JUDETE.find((j) => j.name === judet);
    if (!judetInfo) {
      return NextResponse.json({ ok: false, error: "Județ invalid." }, { status: 400 });
    }

    const { street, number } = splitStreet(String(adresa));

    let county = judetInfo.name;
    let countyCode = judetInfo.code;
    if (judetInfo.code === "B") {
      const sector = sectorBucuresti(String(codPostal));
      if (!sector) {
        return NextResponse.json({ ok: false, error: "Pentru București, codul poștal trebuie să înceapă cu 01–06 (sector)." }, { status: 400 });
      }
      county = sector.county;
      countyCode = sector.countyCode;
    }

    const recipient: ColetAddress = {
      countryCode: "RO",
      postalCode: String(codPostal).trim(),
      city: String(oras).trim(),
      county,
      countyCode,
      street,
      number,
      building: bloc ? String(bloc).trim() : undefined,
      apartment: apartament ? String(apartament).trim() : undefined,
    };

    // pachet estimat: greutate + dimensiuni medii pentru colete mici
    const kg = Math.max(0.1, Number(greutate) || 1);
    const packages = [{ weight: kg, width: 30, height: 20, length: 40 }];

    const result = await estimatePrices({
      sender: SENDER,
      recipient,
      recipientContact: { name: "Client" },
      packages,
      content,
    });

    if (!result.ok || result.options.length === 0) {
      return NextResponse.json({ ok: false, error: result.error ?? "Nu s-a putut calcula livrarea. Verifică datele adresei." });
    }
    // Pretul afisat = cel mai mare tarif dintre curierii disponibili (marja pe livrare)
    const pretMax = Math.max(...result.options.map((o) => o.price));
    return NextResponse.json({ ok: true, pret: Math.round(pretMax * 100) / 100 });
  } catch (e) {
    console.error("[shipping/estimate]", e);
    return NextResponse.json({ ok: false, error: "Eroare la estimarea livrării." }, { status: 500 });
  }
}
