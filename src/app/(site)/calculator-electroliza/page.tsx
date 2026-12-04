import type { Metadata } from "next";
import CalculatorElectroliza from "@/components/calculatoare/CalculatorElectroliza";

export const metadata: Metadata = {
  title: "Calculator clorinator cu sare",
  description:
    "Află capacitatea necesară, în g/h, pentru sistemul de electroliză al piscinei tale.",
};

export default function CalculatorElectrolizaPage() {
  return (
    <div className="depth-bg min-h-screen">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink">
          Calculator clorinator cu sare
        </h1>
        <p className="mt-3 text-slate">
          Află capacitatea necesară, în g/h, pentru sistemul de electroliză al piscinei tale.
        </p>
        <div className="mt-10">
          <CalculatorElectroliza />
        </div>
      </div>
    </div>
  );
}
