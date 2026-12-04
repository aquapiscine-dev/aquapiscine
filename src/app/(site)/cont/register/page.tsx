import type { Metadata } from "next";
import Link from "next/link";
import { ContAuth } from "../ContAuth";

export const metadata: Metadata = { title: "Înregistrare" };

export default function RegisterPage() {
  return (
    <div className="depth-bg min-h-screen">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink">Creează-ți contul</h1>
        <p className="font-cta text-sm text-slate mt-1">
          Ai deja cont?{" "}
          <Link href="/cont/login" className="text-primary-deep underline">Autentifică-te</Link>
        </p>
        <div className="mt-8">
          <ContAuth initial="register" />
        </div>
      </div>
    </div>
  );
}
