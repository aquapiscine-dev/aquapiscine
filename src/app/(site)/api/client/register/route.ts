import { getPayload } from "payload";
import config from "@payload-config";
import { NextResponse } from "next/server";
import { hashParola, seteazaSesiune } from "@/lib/clientAuth";

export async function POST(req: Request) {
  try {
    const { nume, email, telefon, parola } = await req.json();
    if (!nume || !email || !parola) {
      return NextResponse.json({ ok: false, error: "Nume, email și parolă obligatorii" }, { status: 400 });
    }
    if (String(parola).length < 8) {
      return NextResponse.json({ ok: false, error: "Parola trebuie să aibă minim 8 caractere" }, { status: 400 });
    }
    const payload = await getPayload({ config });
    const emailNorm = String(email).toLowerCase().trim();
    const existent = await payload.find({
      collection: "clienti",
      where: { email: { equals: emailNorm } },
      limit: 1,
    });
    if (existent.docs.length > 0) {
      return NextResponse.json({ ok: false, error: "Există deja un cont cu acest email" }, { status: 409 });
    }
    const doc = await payload.create({
      collection: "clienti",
      data: {
        nume: String(nume).trim(),
        email: emailNorm,
        telefon: telefon ? String(telefon).trim() : undefined,
        parolaHash: hashParola(String(parola)),
      },
    });
    await seteazaSesiune(Number(doc.id));
    return NextResponse.json({ ok: true, nume: doc.nume });
  } catch (err) {
    console.error("[register]", err);
    return NextResponse.json({ ok: false, error: "Eroare la creare cont" }, { status: 500 });
  }
}
