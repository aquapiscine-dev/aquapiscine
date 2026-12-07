// Reguli de livrare: <=25 kg -> curier ColetOnline (pret real din API), >25 kg -> paletizat 250 RON
export const GREUTATE_MAX_COLET_KG = 25;
export const PRET_PALETIZAT_RON = 250;
export const GREUTATE_DEFAULT_PRODUS_KG = 2; // pentru produse fara greutate specificata

export function greutateColet(items: Array<{ weight?: number | null; qty?: number }>): number {
  const kg = items.reduce((s, i) => s + (i.weight && i.weight > 0 ? i.weight : GREUTATE_DEFAULT_PRODUS_KG) * (i.qty ?? 1), 0);
  return Math.round(kg * 10) / 10;
}

export function estePaletizat(greutateKg: number): boolean {
  return greutateKg > GREUTATE_MAX_COLET_KG;
}

// Greutatea per unitate vandabila. Pentru pack "rola", weight din feed e per m2
// (sau zgomot ~15) — scalam la greutatea rolei vandute.
export function greutateUnitara(
  weight: number | null | undefined,
  packUnit?: string | null,
  packM2?: number | null,
): number | null {
  if (weight == null || weight <= 0) return null;
  if (packUnit !== "rola" || !packM2 || packM2 <= 0) return weight;
  return weight <= 5 ? Math.round(weight * packM2 * 10) / 10 : Math.max(weight, 30);
}
