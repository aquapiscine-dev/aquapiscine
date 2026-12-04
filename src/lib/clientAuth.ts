import { randomBytes, scryptSync, timingSafeEqual, createHmac } from "crypto";
import { cookies } from "next/headers";

export function hashParola(parola: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(parola, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verificaParola(parola: string, stocat: string): boolean {
  const [salt, hash] = stocat.split(":");
  if (!salt || !hash) return false;
  const test = scryptSync(parola, salt, 64);
  const original = Buffer.from(hash, "hex");
  return test.length === original.length && timingSafeEqual(test, original);
}

const COOKIE = "aq_client";
const SECRET = process.env.CLIENT_SESSION_SECRET ?? "aquapiscine-dev-secret";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 zile

function semneaza(id: number): string {
  return createHmac("sha256", SECRET).update(String(id)).digest("hex").slice(0, 32);
}

export function tokenClient(id: number): string {
  return `${id}.${semneaza(id)}`;
}

export function clientIdDinToken(token: string | undefined): number | null {
  if (!token) return null;
  const [idStr, sig] = token.split(".");
  const id = Number(idStr);
  if (!Number.isInteger(id) || id <= 0 || !sig) return null;
  return sig === semneaza(id) ? id : null;
}

export async function seteazaSesiune(id: number) {
  const store = await cookies();
  store.set(COOKIE, tokenClient(id), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function stergeSesiune() {
  const store = await cookies();
  store.delete(COOKIE);
}

export async function clientCurentId(): Promise<number | null> {
  const store = await cookies();
  return clientIdDinToken(store.get(COOKIE)?.value);
}
