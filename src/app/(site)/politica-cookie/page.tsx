import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Politica privind cookie-urile" };

export default function CookiePage() {
  return <LegalPage slug="politica-cookie" title="Politica privind Cookie-urile (UE)" />;
}
