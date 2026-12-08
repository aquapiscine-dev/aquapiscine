// Pret "vechi" afisat (taiat) = pretul curent + 20%. Pur cosmetic — nu intra in cos/comanda.
export function pretVechi(pret: number): number {
  return Math.round(pret * 1.2 * 100) / 100;
}
