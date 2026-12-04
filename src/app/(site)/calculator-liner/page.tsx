import type { Metadata } from "next";
import CalculatorLiner from "@/components/calculatoare/CalculatorLiner";

export const metadata: Metadata = {
  title: "Calculator liner piscină",
  description:
    "Află suprafața de liner pentru placarea completă a piscinei, cu pierderile de la montaj incluse.",
};

export default function CalculatorLinerPage() {
  return (
    <div className="depth-bg min-h-screen">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink">
          Calculator liner piscină
        </h1>
        <p className="mt-3 text-slate">
          Nu e ușor să estimezi suprafața de liner pentru placarea completă a piscinei. Introdu
          dimensiunile și afli necesarul, cu pierderile de la montaj incluse: în medie 10%, sau 15%
          la piscinele cu scară.
        </p>
        <div className="mt-10">
          <CalculatorLiner />
        </div>
      </div>
    </div>
  );
}
