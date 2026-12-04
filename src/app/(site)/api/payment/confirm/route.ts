import { getPayload } from "payload";
import config from "@payload-config";
import { NextResponse } from "next/server";
import { decryptRelay, decryptItsn, itsnAck, type RelayResponse } from "@/lib/plati";

async function handle(data: RelayResponse, isItsn: boolean): Promise<{ orderNumber?: string; ok: boolean }> {
  const orderNumber = data.orderNumber;
  if (!orderNumber) return { ok: false };

  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "comenzi",
    where: { numarComanda: { equals: orderNumber } },
    limit: 1,
  });
  const comanda = docs[0];
  if (!comanda) {
    console.error("[payment/confirm] comandă negăsită:", orderNumber);
    return { orderNumber, ok: false };
  }

  const code = data.responseCode;
  const update: Record<string, unknown> = {};
  if (code === "2") {
    update.statusPlata = "platita";
    update.statusComanda = "in-procesare";
  } else if (code === "3") {
    update.statusPlata = "neplatita";
  } else if (code) {
    update.statusPlata = "esuata";
  }
  if (Object.keys(update).length > 0) {
    await payload.update({ collection: "comenzi", id: comanda.id, data: update });
  }
  return { orderNumber, ok: true };
}

function paramsFromRequest(req: Request): { relay?: string; crypt?: string; itsn?: string } {
  const url = new URL(req.url);
  return {
    relay: url.searchParams.get("F_Relay_Message") ?? url.searchParams.get("f_relay_message") ?? "",
    crypt: url.searchParams.get("F_Crypt_Message") ?? url.searchParams.get("f_crypt_message") ?? "",
    itsn: url.searchParams.get("f_itsn_message") ?? "",
  };
}

// GET = relay response browser (PTOR); POST = S2S sau ITSN
export async function GET(req: Request) {
  try {
    const p = paramsFromRequest(req);
    if (!p.relay || !p.crypt) return NextResponse.redirect(new URL("/cos", req.url));
    const data = decryptRelay(p.relay, p.crypt);
    console.log("[payment/confirm GET]", JSON.stringify(data));
    const { orderNumber } = await handle(data, false);
    return NextResponse.redirect(new URL(orderNumber ? `/comanda/${orderNumber}` : "/cos", req.url));
  } catch (err) {
    console.error("[payment/confirm GET]", err);
    return NextResponse.redirect(new URL("/cos", req.url));
  }
}

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const get = (k: string) => {
      const v = form.get(k);
      return v ? String(v) : "";
    };

    const isItsn = Boolean(get("f_itsn_message"));
    let data: RelayResponse;
    try {
      data = isItsn
        ? decryptItsn(get("f_itsn_message"), get("f_crypt_message"))
        : decryptRelay(get("F_Relay_Message") || get("f_relay_message"), get("F_Crypt_Message") || get("f_crypt_message"));
    } catch (err) {
      console.error("[payment/confirm] decrypt:", err);
      return new NextResponse("decrypt error", { status: 400 });
    }

    console.log(`[payment/confirm POST ${isItsn ? "ITSN" : "relay"}]`, JSON.stringify(data));
    const { orderNumber, ok } = await handle(data, isItsn);

    if (isItsn) {
      return new NextResponse(itsnAck(data.transId ?? "", ok), {
        status: 200,
        headers: { "Content-Type": "text/xml; charset=utf-8" },
      });
    }
    // POST relay (non-ITSN): confirmare simplă
    return new NextResponse("OK", { status: 200 });
  } catch (err) {
    console.error("[payment/confirm]", err);
    return new NextResponse("error", { status: 500 });
  }
}
