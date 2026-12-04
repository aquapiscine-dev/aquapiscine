import { getPayload } from "payload";
import config from "@payload-config";
import { NextResponse } from "next/server";
import { verificaParola, seteazaSesiune } from "@/lib/clientAuth";

export async function POST(req: Request) {
  try {
    const { email, parola } = await req.json();
    if (!email || !parola) {
      return NextResponse.json({ ok: false, error: "Email și parolă obligatorii" }, { status: 400 });
    }
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: "clienti",
      where: { email: { equals: String(email).toLowerCase().trim() } },
      limit: 1,
    });
    const client = docs[0];
    if (!client || !client.parolaHash || !verificaParola(String(parola), client.parolaHash)) {
      return NextResponse.json({ ok: false, error: "Email sau parolă incorecte" }, { status: 401 });
    }
    await seteazaSesiune(Number(client.id));
    return NextResponse.json({ ok: true, nume: client.nume });
  } catch (err) {
    console.error("[login]", err);
    return NextResponse.json({ ok: false, error: "Eroare la autentificare" }, { status: 500 });
  }
}
