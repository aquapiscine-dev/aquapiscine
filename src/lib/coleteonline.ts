// Client ColeteOnline.ro — OAuth2 client_credentials + estimare preț livrare
const AUTH_URL = "https://auth.colete-online.ro/token";
const API_URL = "https://api.colete-online.ro";

const CLIENT_ID = process.env.COLETONLINE_CLIENT_ID ?? "";
const CLIENT_SECRET = process.env.COLETONLINE_CLIENT_SECRET ?? "";

let cachedToken: { token: string; expiresAt: number } | null = null;

async function getToken(): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAt - 60_000) return cachedToken.token;
  const res = await fetch(AUTH_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`ColetOnline auth ${res.status}`);
  const data = await res.json();
  cachedToken = { token: data.access_token, expiresAt: Date.now() + (data.expires_in ?? 7200) * 1000 };
  return cachedToken.token;
}

export type ColetAddress = {
  countryCode: string;
  postalCode: string;
  city: string;
  county: string;
  countyCode: string;
  street: string;
  number: string;
  building?: string;
  floor?: string;
  apartment?: string;
};

export type ColetPackage = { weight: number; width: number; height: number; length: number };

export type ColetPriceOption = {
  serviceId: number;
  courierName: string;
  serviceName: string;
  price: number;
};

// ColetOnline cere content 2-50 caractere
export function coletContent(items: Array<{ name?: string }>): string {
  const s = items
    .map((i) => i.name ?? "")
    .filter(Boolean)
    .slice(0, 3)
    .join(", ")
    .slice(0, 50)
    .trim();
  return s.length >= 2 ? s : "Produse";
}

export type ColetPriceResult = {
  ok: boolean;
  options: ColetPriceOption[];
  error?: string;
};

function buildOrder(sender: ColetAddress, recipient: ColetAddress, packages: ColetPackage[], content: string) {
  return {
    sender: {
      contact: { name: "Aquapiscine", phone: "0722000000", email: "contact@aquapiscine.ro" },
      address: sender,
      validationStrategy: "priceMinimal",
    },
    recipient: {
      contact: { name: "Client", phone: "0722000000", email: "contact@aquapiscine.ro" },
      address: recipient,
      validationStrategy: "priceMinimal",
    },
    packages: { type: 2, content, list: packages },
    service: { selectionType: "bestPrice", grades: ["delivery"] },
  };
}

// Estimeaza preturile pentru toate courierii disponibili (lista sortata dupa pret)
export async function estimatePrices(opts: {
  sender: ColetAddress;
  recipient: ColetAddress;
  recipientContact?: { name?: string; phone?: string; email?: string };
  packages: ColetPackage[];
  content?: string;
}): Promise<ColetPriceResult> {
  try {
    const token = await getToken();
    const order = buildOrder(opts.sender, opts.recipient, opts.packages, opts.content ?? "Produse");
    if (opts.recipientContact) {
      order.recipient.contact = { ...order.recipient.contact, ...opts.recipientContact };
    }
    const res = await fetch(`${API_URL}/order/price?context=client`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(order),
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = Array.isArray(data?.errors)
        ? data.errors.map((e: { parameter?: string; message?: string }) => `${e.parameter}: ${e.message}`).join("; ")
        : data?.message ?? `HTTP ${res.status}`;
      return { ok: false, options: [], error: msg };
    }
    const list = Array.isArray(data?.list) ? data.list : data?.selected ? [data.selected] : [];
    const options: ColetPriceOption[] = (list as Array<{
      price?: { total?: number };
      service?: { id?: number; courierName?: string; name?: string };
    }>)
      .map((o) => ({
        serviceId: o.service?.id ?? 0,
        courierName: o.service?.courierName ?? "",
        serviceName: o.service?.name ?? "",
        price: o.price?.total ?? 0,
      }))
      .filter((o) => o.serviceId > 0 && o.price > 0)
      .sort((a, b) => a.price - b.price);
    return { ok: true, options };
  } catch (e) {
    return { ok: false, options: [], error: e instanceof Error ? e.message : "Eroare ColetOnline" };
  }
}

export type ColetOrderResult = {
  ok: boolean;
  awb?: string;
  uniqueId?: string;
  courierName?: string;
  serviceName?: string;
  price?: number;
  error?: string;
};

// Creeaza coletul real in ColetOnline (POST /order) — intoarce AWB-ul
export async function createColet(opts: {
  sender: ColetAddress;
  recipient: ColetAddress;
  recipientContact: { name: string; phone?: string; email?: string };
  senderContact?: { name?: string; phone?: string; email?: string };
  serviceId: number;
  packages: ColetPackage[];
  content?: string;
}): Promise<ColetOrderResult> {
  try {
    const token = await getToken();
    const order = {
      sender: {
        contact: { name: "Aquapiscine", phone: "0722000000", email: "contact@aquapiscine.ro", ...opts.senderContact },
        address: opts.sender,
        validationStrategy: "minimal",
      },
      recipient: {
        contact: { name: opts.recipientContact.name, phone: opts.recipientContact.phone, email: opts.recipientContact.email },
        address: opts.recipient,
        validationStrategy: "minimal",
      },
      packages: { type: 2, content: opts.content ?? "Produse", list: opts.packages },
      service: { selectionType: "directId", serviceIds: [opts.serviceId], grades: ["delivery"] },
    };
    const res = await fetch(`${API_URL}/order`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(order),
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = Array.isArray(data?.errors)
        ? data.errors.map((e: { parameter?: string; message?: string }) => `${e.parameter}: ${e.message}`).join("; ")
        : data?.message ?? `HTTP ${res.status}`;
      return { ok: false, error: msg };
    }
    return {
      ok: true,
      awb: data?.awb,
      uniqueId: data?.uniqueId,
      courierName: data?.service?.courierName,
      serviceName: data?.service?.name,
      price: data?.service?.price?.total,
    };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Eroare ColetOnline" };
  }
}
