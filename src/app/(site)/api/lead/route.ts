import { getPayload } from "payload";
import config from "@payload-config";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { nume, telefon, email, sursa, configuratie, mesaj, consultanta } = body ?? {};

    if (!nume || !email) {
      return NextResponse.json({ ok: false, error: "Nume și email sunt obligatorii" }, { status: 400 });
    }

    const payload = await getPayload({ config });
    await payload.create({
      collection: "leads",
      data: {
        nume: String(nume).slice(0, 200),
        telefon: telefon ? String(telefon).slice(0, 50) : undefined,
        email: String(email).slice(0, 200),
        sursa: ["configurator-piscina", "contact", "altul"].includes(sursa) ? sursa : "altul",
        configuratie: configuratie ?? undefined,
        mesaj: mesaj ? String(mesaj).slice(0, 5000) : undefined,
        consultanta: Boolean(consultanta),
      },
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[lead]", err);
    return NextResponse.json({ ok: false, error: "Eroare la salvarea cererii" }, { status: 500 });
  }
}
