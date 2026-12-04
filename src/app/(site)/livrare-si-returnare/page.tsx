import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Livrare și returnare" };

export default function LivrarePage() {
  return (
    <LegalPage
      slug="livrare-si-returnare"
      title="Livrare și returnare"
      intro="Informații complete despre transport și politica de retur."
    />
  );
}
