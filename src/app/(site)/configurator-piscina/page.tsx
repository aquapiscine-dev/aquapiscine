import type { Metadata } from "next";
import ConfiguratorPiscina from "@/components/calculatoare/ConfiguratorPiscina";

export const metadata: Metadata = {
  title: "Configurator piscină",
  description:
    "Alege tipul piscinei, dimensiunile, finisajele și echipamentele, în 4 pași. La final vezi costul estimativ și poți primi oferta pe email.",
};

export default function ConfiguratorPiscinaPage() {
  return (
    <div className="depth-bg min-h-screen">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink">
          Configurator piscină
        </h1>
        <p className="mt-3 text-slate">
          Alege tipul piscinei, dimensiunile, finisajele și echipamentele, în 4 pași. La final vezi
          costul estimativ și poți primi oferta pe email.
        </p>
        <div className="mt-10">
          <ConfiguratorPiscina />
        </div>
      </div>
    </div>
  );
}
