import type { Metadata } from "next";
import { CheckoutForm } from "./CheckoutForm";

export const metadata: Metadata = { title: "Finalizare comandă" };

export default function CheckoutPage() {
  return <CheckoutForm />;
}
