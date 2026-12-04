import type { Metadata } from "next";
import CalculatorPompa from "@/components/calculatoare/CalculatorPompa";

export const metadata: Metadata = {
  title: "Calculator pompă de căldură",
  description:
    "Determină puterea necesară, în kW, pentru încălzirea piscinei tale.",
};

export default function CalculatorPompaPage() {
  return (
    <div className="depth-bg min-h-screen">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink">
          Calculator pompă de căldură
        </h1>
        <p className="mt-3 text-slate">
          Determină puterea necesară, în kW, pentru încălzirea piscinei tale.
        </p>
        <div className="mt-10">
          <CalculatorPompa />
        </div>
      </div>
    </div>
  );
}
