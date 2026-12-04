import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Politica de confidențialitate" };

export default function ConfidentialitatePage() {
  return <LegalPage slug="politica-confidentialitate" title="Politica de confidențialitate" />;
}
