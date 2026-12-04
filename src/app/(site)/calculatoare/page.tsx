import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Calculatoare pentru piscine",
  description:
    "Alege calculatorul de care ai nevoie și primești o estimare în câteva secunde. Pentru dimensionarea exactă, ne poți contacta oricând.",
};

const calculators = [
  {
    href: "/configurator-piscina",
    img: "/uploads/categories/piscine-isoblok.webp",
    title: "Configurator piscină",
    desc: "Alege structura, finisajele și echipamentele, în 4 pași, și vezi costul estimativ al piscinei tale.",
    result: "Rezultat în lei și euro",
  },
  {
    href: "/calculator-liner",
    img: "/uploads/categories/liner-si-accesorii.webp",
    title: "Calculator liner",
    desc: "Află suprafața de liner pentru placarea completă, cu pierderile de la montaj incluse.",
    result: "Rezultat în mp și role",
  },
  {
    href: "/calculator-pompa-de-caldura",
    img: "/uploads/categories/pompe-de-caldura.webp",
    title: "Calculator pompă de căldură",
    desc: "Determină puterea necesară pentru încălzirea piscinei, după volum, temperaturi și configurație.",
    result: "Rezultat în kW",
  },
  {
    href: "/calculator-electroliza",
    img: "/uploads/categories/aparate-electroliza-si-hidroliza.webp",
    title: "Calculator electroliză",
    desc: "Dimensionează clorinatorul cu sare după volum, număr de persoane și temperatura apei.",
    result: "Rezultat în g/h",
  },
  {
    href: "/calculator-dezumidificare",
    img: "/uploads/categories/dezumidificatoare.webp",
    title: "Calculator dezumidificare",
    desc: "Află câți litri pe zi trebuie extrași din aer și ce debit de aer îți trebuie într-o hală cu piscină interioară.",
    result: "Rezultat în l/zi și m³/h",
  },
];

export default function CalculatoarePage() {
  return (
    <div className="depth-bg min-h-screen">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink">
          Calculatoare pentru piscine
        </h1>
        <p className="mt-3 max-w-2xl text-slate">
          Alege calculatorul de care ai nevoie și primești o estimare în câteva secunde.
          Pentru dimensionarea exactă, ne poți contacta oricând.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {calculators.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="tile tile-hover group flex flex-col overflow-hidden"
            >
              <div className="relative h-44 w-full overflow-hidden bg-water-100">
                <Image
                  src={c.img}
                  alt={c.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-display text-lg font-bold text-ink">{c.title}</h2>
                <p className="mt-2 flex-1 text-sm text-slate">{c.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="tile-legend">{c.result}</span>
                  <span className="font-cta text-sm font-medium uppercase tracking-wide text-primary-deep">
                    Deschide calculatorul →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
