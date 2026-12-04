import type { Metadata } from "next";
import CalculatorDezumidificare from "@/components/calculatoare/CalculatorDezumidificare";

export const metadata: Metadata = {
  title: "Calculator dezumidificare",
  description:
    "Calculează câți litri de apă trebuie extrași pe zi din aer și ce debit de aer îți trebuie într-o încăpere cu piscină interioară.",
};

export default function CalculatorDezumidificarePage() {
  return (
    <div className="depth-bg min-h-screen">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink">
          Calculator dezumidificare
        </h1>
        <p className="mt-3 text-slate">
          Calculează câți litri de apă trebuie extrași pe zi din aer și ce debit de aer îți trebuie
          într-o încăpere cu piscină interioară.
        </p>
        <div className="mt-10">
          <CalculatorDezumidificare />
        </div>
      </div>
    </div>
  );
}
