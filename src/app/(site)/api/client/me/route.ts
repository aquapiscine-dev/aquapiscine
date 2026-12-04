import { getPayload } from "payload";
import config from "@payload-config";
import { NextResponse } from "next/server";
import { clientCurentId } from "@/lib/clientAuth";

export async function GET() {
  const id = await clientCurentId();
  if (!id) return NextResponse.json({ ok: false, client: null });
  try {
    const payload = await getPayload({ config });
    const client = await payload.findByID({ collection: "clienti", id });
    return NextResponse.json({
      ok: true,
      client: {
        id: client.id,
        nume: client.nume,
        email: client.email,
        telefon: client.telefon,
        adresaImplicita: client.adresaImplicita,
        facturare: client.facturare,
      },
    });
  } catch {
    return NextResponse.json({ ok: false, client: null });
  }
}
