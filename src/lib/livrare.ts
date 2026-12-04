// Reguli de livrare: <=25 kg -> curier ColetOnline 35 RON/colet fix, >25 kg -> paletizat 250 RON
export const GREUTATE_MAX_COLET_KG = 25;
export const PRET_CURIER_RON = 35;
export const PRET_PALETIZAT_RON = 250;
export const GREUTATE_DEFAULT_PRODUS_KG = 2; // pentru produse fara greutate specificata

export function greutateColet(items: Array<{ weight?: number | null; qty?: number }>): number {
  const kg = items.reduce((s, i) => s + (i.weight && i.weight > 0 ? i.weight : GREUTATE_DEFAULT_PRODUS_KG) * (i.qty ?? 1), 0);
  return Math.round(kg * 10) / 10;
}

export function estePaletizat(greutateKg: number): boolean {
  return greutateKg > GREUTATE_MAX_COLET_KG;
}
