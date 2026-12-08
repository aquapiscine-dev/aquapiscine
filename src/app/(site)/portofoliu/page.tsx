import type { Metadata } from "next";
import { PROIECTE } from "@/lib/portofoliu";
import { PortofoliuGrid } from "@/components/PortofoliuGrid";

export const metadata: Metadata = {
  title: "Portofoliu lucrări — piscine și saune construite de Aquapiscine",
  description:
    "Proiecte realizate de Aquapiscine în toată România: construcții piscine private, saune și spa. Galerii foto pentru fiecare lucrare.",
};

export default function PortofoliuPage() {
  // afisam doar proiectele cu imagini descarcate (restul vin la completare)
  const proiecte = PROIECTE.filter((p) => p.imagini.length > 0);
  const totalFoto = proiecte.reduce((s, p) => s + p.imagini.length, 0);

  return (
    <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-10">
      {/* header */}
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
          Lucrările noastre
        </span>
        <h1 className="font-display mt-2 text-3xl sm:text-4xl font-extrabold text-ink">
          Proiecte realizate
        </h1>
        <p className="mt-3 text-slate leading-relaxed">
          Fiecare proiect este unic. Descoperă lucrările noastre de construcții
          piscine și saune executate în toată România — {proiecte.length} proiecte,
          peste {totalFoto} de fotografii din șantier și după predare.
        </p>
      </div>

      <div className="mt-8">
        <PortofoliuGrid proiecte={proiecte} />
      </div>

      {/* CTA */}
      <div className="mt-14 card !p-8 sm:!p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 bg-navy !border-0">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">
            Vrei o piscină asemănătoare?
          </h2>
          <p className="mt-1 text-sm text-white/70 max-w-lg">
            De la trasarea pe teren până la camera tehnică — ne ocupăm de tot.
            Spune-ne ce vrei și îți facem o ofertă.
          </p>
        </div>
        <a href="tel:+40772286246" className="btn-primary btn-pill shrink-0">
          Sună-ne: 0772 286 246
        </a>
      </div>
    </div>
  );
}
