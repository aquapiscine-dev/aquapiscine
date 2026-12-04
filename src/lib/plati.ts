import crypto from "crypto";
import { XMLParser } from "fast-xml-parser";

const PO_URL = "https://secure.plationline.ro/";
const AES_ALG = "aes-256-cbc";

function env(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`${name} lipsește din .env`);
  return v.replace(/\\n/g, "\n");
}

export const plati = {
  get login() { return env("PLATIONLINE_LOGIN"); },
  get website() { return process.env.PLATIONLINE_WEBSITE ?? "aquapiscine.ro"; },
  get rsaPublicAuth() { return env("PLATIONLINE_RSA_PUBLIC_AUTH"); },
  get rsaPrivateItn() { return env("PLATIONLINE_RSA_PRIVATE_ITN"); },
  get ivAuth() { return env("PLATIONLINE_IV_AUTH"); },
  get ivItn() { return env("PLATIONLINE_IV_ITN"); },
  get testMode() { return process.env.PLATIONLINE_TEST !== "0"; },
};

// ---------- utilitare ----------

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function xmlTag(name: string, value: string | number | boolean | undefined | null): string {
  if (value === undefined || value === null || value === "") return "";
  return `<${name}>${esc(String(value))}</${name}>`;
}

function aesEncrypt(plain: string, keyAscii: string, ivAscii: string): Buffer {
  const key = Buffer.from(keyAscii, "utf8");
  const iv = Buffer.from(ivAscii, "utf8");
  const cipher = crypto.createCipheriv(AES_ALG, key, iv);
  return Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
}

function aesDecrypt(data: Buffer, keyAscii: string, ivAscii: string): string {
  const key = Buffer.from(keyAscii, "utf8");
  const iv = Buffer.from(ivAscii, "utf8");
  const decipher = crypto.createDecipheriv(AES_ALG, key, iv);
  return Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8");
}

function rsaEncryptPublic(pem: string, data: Buffer): Buffer {
  return crypto.publicEncrypt({ key: pem, padding: crypto.constants.RSA_PKCS1_PADDING }, data);
}

function rsaDecryptPrivate(pem: string, data: Buffer): Buffer {
  return crypto.privateDecrypt({ key: pem, padding: crypto.constants.RSA_PKCS1_PADDING }, data);
}

function hexToStr(hex: string): string {
  let out = "";
  for (let i = 0; i < hex.length; i += 2) out += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
  return out;
}

// ---------- auth request ----------

export type PlatiAuthRequest = {
  orderNumber: string;
  amount: number;
  currency?: string;
  language?: string;
  orderString?: string;
  customerIp?: string;
  contact?: {
    email?: string;
    phone?: string;
    mobile?: string;
    firstName?: string;
    lastName?: string;
  };
  invoice?: {
    company?: string;
    cui?: string;
    regCom?: string;
    cnp?: string;
    zip?: string;
    country?: string;
    state?: string;
    city?: string;
    address?: string;
    email?: string;
  };
  shipping?: {
    sameAsCustomer?: 0 | 1 | 2;
    company?: string;
    zip?: string;
    country?: string;
    state?: string;
    city?: string;
    address?: string;
  };
  relayResponseUrl?: string;
  relayMethod?: "PTOR" | "POST_S2S_PO_PAGE" | "POST_S2S_MT_PAGE" | "SOAP_PO_PAGE" | "SOAP_MT_PAGE";
  postDeclined?: boolean;
  items?: Array<{
    prodid?: string | number;
    name: string;
    description?: string;
    qty: number;
    itemprice: number; // fără TVA, per bucată
    vat: number;       // TVA per bucată * qty
    stamp?: string;
  }>;
  shippingCart?: { name?: string; price?: number; vat?: number };
};

function poTimestamp(): string {
  // format identic PHP date('Y-m-d\TH:i:sP') → 2026-12-04T09:20:00+02:00
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  const off = -d.getTimezoneOffset();
  const sign = off >= 0 ? "+" : "-";
  const oh = pad(Math.floor(Math.abs(off) / 60));
  const om = pad(Math.abs(off) % 60);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}${sign}${oh}:${om}`;
}

function buildAuthMessageXml(req: PlatiAuthRequest): string {
  // Colectăm toate tag-urile într-un map și sortăm alfabetic — identic cu ksort() din kitul PHP
  const flat = new Map<string, string>();
  const set = (k: string, v: string | number | boolean | undefined | null) => {
    if (v !== undefined && v !== null && v !== "") flat.set(k, String(v));
  };

  set("f_action", 2);
  set("f_amount", req.amount.toFixed(2));
  set("f_auth_minutes", 20);
  set("f_currency", req.currency ?? "RON");
  set("f_language", req.language ?? "RO");
  set("f_login", plati.login);
  set("f_order_number", req.orderNumber.slice(0, 50));
  set("f_order_string", (req.orderString ?? `Comanda ${req.orderNumber}`).slice(0, 250));
  set("f_sequence", Math.floor(Math.random() * 1000) + 1);
  set("f_test_request", plati.testMode ? 1 : 0);
  set("f_timestamp", poTimestamp());
  set("f_website", plati.website);
  if (req.customerIp) set("f_customer_ip", req.customerIp);

  const xml = (entries: Array<[string, string]>): string =>
    entries.map(([k, v]) => `<${k}>${esc(v)}</${k}>`).join("\n");

  // customer_info
  let customerInfo = "";
  if (req.contact || req.invoice) {
    const contactEntries: Array<[string, string]> = [];
    if (req.contact) {
      const c = [
        ["f_email", req.contact.email],
        ["f_phone", req.contact.phone],
        ["f_mobile_number", req.contact.mobile],
        ["f_first_name", req.contact.firstName],
        ["f_last_name", req.contact.lastName],
      ] as Array<[string, string | undefined]>;
      for (const [k, v] of c) if (v) contactEntries.push([k, v]);
    }
    contactEntries.sort(([a], [b]) => a.localeCompare(b));
    const inv = req.invoice;
    const invEntries: Array<[string, string]> = [];
    if (inv) {
      const c = [
        ["f_company", inv.company],
        ["f_cui", inv.cui],
        ["f_reg_com", inv.regCom],
        ["f_cnp", inv.cnp],
        ["f_zip", inv.zip ?? "-"],
        ["f_country", inv.country ?? "Romania"],
        ["f_state", inv.state],
        ["f_city", inv.city],
        ["f_address", inv.address],
        ["f_email", inv.email],
      ] as Array<[string, string | undefined]>;
      for (const [k, v] of c) if (v) invEntries.push([k, v]);
    }
    invEntries.sort(([a], [b]) => a.localeCompare(b));
    customerInfo = `<customer_info>\n${contactEntries.length ? `<contact>\n${xml(contactEntries)}\n</contact>\n` : ""}${invEntries.length ? `<invoice>\n${xml(invEntries)}\n</invoice>\n` : ""}</customer_info>`;
  }

  // shipping_info
  let shippingInfo = "";
  if (req.shipping) {
    const s = req.shipping;
    const addrEntries: Array<[string, string]> = [];
    if ((s.sameAsCustomer ?? 0) === 0) {
      const c = [
        ["f_company", s.company],
        ["f_zip", s.zip ?? "-"],
        ["f_country", s.country ?? "Romania"],
        ["f_state", s.state],
        ["f_city", s.city],
        ["f_address", s.address],
      ] as Array<[string, string | undefined]>;
      for (const [k, v] of c) if (v) addrEntries.push([k, v]);
    }
    addrEntries.sort(([a], [b]) => a.localeCompare(b));
    shippingInfo = `<shipping_info>\n<same_info_as>${s.sameAsCustomer ?? 0}</same_info_as>\n${addrEntries.length ? `<address>\n${xml(addrEntries)}\n</address>\n` : ""}</shipping_info>`;
  }

  // transaction_relay_response
  let relay = "";
  if (req.relayResponseUrl) {
    const entries: Array<[string, string]> = [
      ["f_relay_response_url", req.relayResponseUrl],
      ["f_relay_method", req.relayMethod ?? "POST_S2S_PO_PAGE"],
      ["f_post_declined", req.postDeclined ?? true ? "1" : "0"],
      ["f_relay_handshake", "1"],
    ];
    entries.sort(([a], [b]) => a.localeCompare(b));
    relay = `<transaction_relay_response>\n${xml(entries)}\n</transaction_relay_response>`;
  }

  // f_order_cart
  let cart = "";
  if (req.items && req.items.length > 0) {
    const today = new Date().toISOString().slice(0, 10);
    const itemsXml = req.items
      .map((it) => {
        const entries: Array<[string, string]> = [];
        const c = [
          ["prodid", it.prodid !== undefined ? String(it.prodid) : undefined],
          ["name", (it.name || "Produs").slice(0, 250)],
          ["description", (it.description ?? it.name ?? "Produs").slice(0, 250)],
          ["qty", String(it.qty)],
          ["itemprice", it.itemprice.toFixed(2)],
          ["vat", it.vat.toFixed(2)],
          ["stamp", it.stamp ?? today],
          ["prodtype_id", "0"],
        ] as Array<[string, string | undefined]>;
        for (const [k, v] of c) if (v !== undefined && v !== "") entries.push([k, v]);
        entries.sort(([a], [b]) => a.localeCompare(b));
        return `<item>\n${xml(entries)}\n</item>`;
      })
      .join("\n");
    let shipXml = "";
    if (req.shippingCart) {
      const sc = req.shippingCart;
      const entries: Array<[string, string]> = [];
      const c = [
        ["name", (sc.name ?? "Livrare").slice(0, 250)],
        ["price", sc.price !== undefined ? sc.price.toFixed(2) : undefined],
        ["vat", sc.vat !== undefined ? sc.vat.toFixed(2) : undefined],
      ] as Array<[string, string | undefined]>;
      for (const [k, v] of c) if (v !== undefined) entries.push([k, v]);
      entries.sort(([a], [b]) => a.localeCompare(b));
      shipXml = `<shipping>\n${xml(entries)}\n</shipping>`;
    }
    cart = `<f_order_cart>\n${itemsXml}\n${shipXml}\n</f_order_cart>`;
  }

  // Asamblăm totul sortat alfabetic la nivel rădăcină (ksort)
  const sections: Array<[string, string]> = [];
  for (const [k, v] of flat) sections.push([k, `<${k}>${esc(v)}</${k}>`]);
  if (customerInfo) sections.push(["customer_info", customerInfo]);
  if (cart) sections.push(["f_order_cart", cart]);
  if (shippingInfo) sections.push(["shipping_info", shippingInfo]);
  if (relay) sections.push(["transaction_relay_response", relay]);
  sections.sort(([a], [b]) => a.localeCompare(b));

  return `<?xml version="1.0" encoding="utf-8"?>\n<po_auth_request>\n${sections.map(([, v]) => v).join("\n")}\n</po_auth_request>`;
}

function buildPoRequestXml(messageXml: string): { xml: string; aesKey: string } {
  const aesKey = crypto.randomBytes(16).toString("hex").slice(0, 32); // 32 chars ASCII
  const enc = aesEncrypt(messageXml, aesKey, plati.ivAuth);
  const fMessage = Buffer.from(enc.toString("base64"), "utf8").toString("hex"); // hex(base64)
  const fCrypt = rsaEncryptPublic(plati.rsaPublicAuth, Buffer.from(aesKey, "utf8")).toString("base64");

  const xml = `<?xml version="1.0" encoding="utf-8"?>
<po_request>
${xmlTag("f_login", plati.login)}
${xmlTag("f_message", fMessage)}
${xmlTag("f_crypt_message", fCrypt)}
</po_request>`;
  return { xml, aesKey };
}

// PlatiOnline așteaptă po_request direct în body (fără envelope SOAP) — verificat cu captura reală a kitului PHP

export type AuthResult = {
  ok: boolean;
  redirectUrl?: string;
  transId?: string;
  errorCode?: string;
  errorReason?: string;
  raw?: string;
};

export async function platiAuth(req: PlatiAuthRequest): Promise<AuthResult> {
  const messageXml = buildAuthMessageXml(req);
  const { xml } = buildPoRequestXml(messageXml);

  const res = await fetch(PO_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/xml; charset=utf-8",
      "User-Agent": "PlatiOnline-SOAP",
      SOAPAction: '"auth-only"',
    },
    body: xml,
  });
  const text = await res.text();
  if (!res.ok) {
    return { ok: false, errorReason: `HTTP ${res.status}: ${text.slice(0, 300)}`, raw: text.slice(0, 2000) };
  }

  // Răspunsul SOAP conține po_auth_url_response — extragem câmpurile
  const fields = extractFields(text);
  const errCode = fields.PO_ERROR_CODE ?? fields.po_error_code;
  if (errCode === "1" || errCode === "true") {
    return {
      ok: false,
      errorCode: errCode,
      errorReason: fields.PO_ERROR_REASON ?? fields.po_error_reason ?? "Eroare PlatiOnline",
      raw: text.slice(0, 2000),
    };
  }
  const redirectUrl = fields.PO_REDIRECT_URL ?? fields.po_redirect_url;
  const transId = fields.X_TRANS_ID ?? fields.x_trans_id;
  if (!redirectUrl) {
    return { ok: false, errorReason: "Nu s-a primit URL de redirect", raw: text.slice(0, 2000) };
  }
  return { ok: true, redirectUrl, transId };
}

// Extrage tag-urile <nume>valoare</nume> din XML (inclusiv conținut CDATA)
function extractFields(xml: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /<([A-Za-z_][\w.-]*)[^>]*>((?:<!\[CDATA\[[\s\S]*?\]\]>|[^<]*))<\/\1>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml))) {
    let v = m[2].trim();
    const cdata = /^<!\[CDATA\[([\s\S]*)\]\]>$/.exec(v);
    if (cdata) v = cdata[1].trim();
    out[m[1].toUpperCase()] = v;
  }
  return out;
}

// ---------- decrypt responses (relay / ITSN) ----------

export type RelayResponse = {
  orderNumber?: string;
  transId?: string;
  responseCode?: string;
  responseReasonCode?: string;
  responseReasonText?: string;
  authCode?: string;
  amount?: string;
  currency?: string;
  actionCode?: string;
  raw?: Record<string, string>;
};

export function decryptRelay(fRelayMessage: string, fCryptMessage: string): RelayResponse {
  if (!fRelayMessage || !fCryptMessage) throw new Error("Lipsesc F_Relay_Message/F_Crypt_Message");
  const aesKey = rsaDecryptPrivate(plati.rsaPrivateItn, Buffer.from(fCryptMessage, "base64")).toString("utf8");
  const cipherBytes = Buffer.from(hexToStr(fRelayMessage), "base64");
  const xml = aesDecrypt(cipherBytes, aesKey, plati.ivItn);
  const f = extractFields(xml);
  return {
    orderNumber: f.F_ORDER_NUMBER,
    transId: f.X_TRANS_ID,
    responseCode: f.X_RESPONSE_CODE,
    responseReasonCode: f.X_RESPONSE_REASON_CODE,
    responseReasonText: f.X_RESPONSE_REASON_TEXT,
    authCode: f.X_AUTH_CODE,
    amount: f.F_AMOUNT,
    currency: f.F_CURRENCY,
    actionCode: f.X_ACTION_CODE,
    raw: f,
  };
}

export function decryptItsn(fItsnMessage: string, fCryptMessage: string): RelayResponse {
  if (!fItsnMessage || !fCryptMessage) throw new Error("Lipsesc f_itsn_message/f_crypt_message");
  const aesKey = rsaDecryptPrivate(plati.rsaPrivateItn, Buffer.from(fCryptMessage, "base64")).toString("utf8");
  const cipherBytes = Buffer.from(hexToStr(fItsnMessage), "base64");
  const xml = aesDecrypt(cipherBytes, aesKey, plati.ivItn);
  const f = extractFields(xml);
  return {
    orderNumber: f.F_ORDER_NUMBER,
    transId: f.X_TRANS_ID,
    responseCode: f.X_RESPONSE_CODE,
    responseReasonCode: f.X_RESPONSE_REASON_CODE,
    responseReasonText: f.X_RESPONSE_REASON_TEXT,
    authCode: f.X_AUTH_CODE,
    amount: f.F_AMOUNT,
    currency: f.F_CURRENCY,
    actionCode: f.X_ACTION_CODE,
    raw: f,
  };
}

// Răspunsul așteptat de PlatiOnline la ITSN
export function itsnAck(transId: string, ok: boolean): string {
  return `<?xml version="1.0" encoding="UTF-8" ?>
<itsn>
<x_trans_id>${esc(transId)}</x_trans_id>
<merchServerStamp>${new Date().toISOString().slice(0, 19).replace("T", " ")}</merchServerStamp>
<f_response_code>${ok ? 1 : 0}</f_response_code>
</itsn>`;
}

// ---------- query (status tranzacție) ----------

export type QueryResult = {
  ok: boolean;
  orderNumber?: string;
  transId?: string;
  statusFin1?: string;
  statusFin2?: string;
  errorReason?: string;
};

export async function platiQuery(orderNumber: string, transId?: string): Promise<QueryResult> {
  const messageXml = buildQueryMessageXml(orderNumber, transId);
  const { xml } = buildPoRequestXmlFor("po_query", messageXml);

  const res = await fetch(PO_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/xml; charset=utf-8",
      "User-Agent": "PlatiOnline-SOAP",
      SOAPAction: '"query"',
    },
    body: xml,
  });
  const text = await res.text();
  const f = extractFields(text);
  if (f.PO_ERROR_CODE === "1" || f.PO_ERROR_CODE === "true") {
    return { ok: false, errorReason: f.PO_ERROR_REASON ?? "Eroare query" };
  }
  // structura: ORDER > TRANZACTION > STATUS_FIN1/STATUS_FIN2 > CODE
  const order = extractNested(text, "ORDER");
  const txn = extractNested(order ?? text, "TRANZACTION");
  const fin1 = extractNested(txn ?? "", "STATUS_FIN1");
  const fin2 = extractNested(txn ?? "", "STATUS_FIN2");
  return {
    ok: true,
    orderNumber: extractTag(order ?? "", "F_ORDER_NUMBER"),
    transId: extractTag(txn ?? "", "X_TRANS_ID"),
    statusFin1: extractTag(fin1 ?? "", "CODE"),
    statusFin2: extractTag(fin2 ?? "", "CODE"),
  };
}

function extractNested(xml: string, tag: string): string | null {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i");
  const m = re.exec(xml);
  return m ? m[1] : null;
}

function extractTag(xml: string, tag: string): string | undefined {
  const m = new RegExp(`<${tag}[^>]*>([^<]*)</${tag}>`, "i").exec(xml);
  return m?.[1]?.trim();
}

function buildQueryMessageXml(orderNumber: string, transId?: string): string {
  const parts = [
    '<?xml version="1.0" encoding="utf-8"?>',
    "<po_query>",
    xmlTag("f_action", 0),
    xmlTag("f_login", plati.login),
    xmlTag("f_order_number", orderNumber.slice(0, 50)),
    xmlTag("f_website", plati.website),
    xmlTag("f_timestamp", poTimestamp()),
  ];
  if (transId) parts.push(xmlTag("x_trans_id", transId));
  parts.push("</po_query>");
  return parts.join("\n");
}

function buildPoRequestXmlFor(type: string, messageXml: string): { xml: string } {
  const aesKey = crypto.randomBytes(16).toString("hex").slice(0, 32);
  const enc = aesEncrypt(messageXml, aesKey, plati.ivAuth);
  const fMessage = Buffer.from(enc.toString("base64"), "utf8").toString("hex");
  const fCrypt = rsaEncryptPublic(plati.rsaPublicAuth, Buffer.from(aesKey, "utf8")).toString("base64");
  return {
    xml: `<?xml version="1.0" encoding="utf-8"?>
<po_request>
${xmlTag("f_login", plati.login)}
${xmlTag("f_message", fMessage)}
${xmlTag("f_crypt_message", fCrypt)}
</po_request>`,
  };
}

// Parser import păstrat pentru uz ulterior (ITN complex)
export { XMLParser };
