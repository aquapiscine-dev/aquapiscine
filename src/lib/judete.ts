// Judete Romaniei cu countyCode ColetOnline (ISO 3166-2:RO fara prefixul RO-)
export type Judet = { name: string; code: string };

export const JUDETE: Judet[] = [
  { name: "Alba", code: "AB" },
  { name: "Arad", code: "AR" },
  { name: "Argeș", code: "AG" },
  { name: "Bacău", code: "BC" },
  { name: "Bihor", code: "BH" },
  { name: "Bistrița-Năsăud", code: "BN" },
  { name: "Botoșani", code: "BT" },
  { name: "Brașov", code: "BR" },
  { name: "Brăila", code: "BV" },
  { name: "Bucharest", code: "B" }, // denumire afisata: București
  { name: "Buzău", code: "BZ" },
  { name: "Caraș-Severin", code: "CS" },
  { name: "Călărași", code: "CL" },
  { name: "Cluj", code: "CJ" },
  { name: "Constanța", code: "CT" },
  { name: "Covasna", code: "CV" },
  { name: "Dâmbovița", code: "DB" },
  { name: "Dolj", code: "DJ" },
  { name: "Galați", code: "GL" },
  { name: "Giurgiu", code: "GR" },
  { name: "Gorj", code: "GJ" },
  { name: "Harghita", code: "HR" },
  { name: "Hunedoara", code: "HD" },
  { name: "Ialomița", code: "IL" },
  { name: "Iași", code: "IS" },
  { name: "Ilfov", code: "IF" },
  { name: "Maramureș", code: "MM" },
  { name: "Mehedinți", code: "MH" },
  { name: "Mureș", code: "MS" },
  { name: "Neamț", code: "NT" },
  { name: "Olt", code: "OT" },
  { name: "Prahova", code: "PH" },
  { name: "Satu Mare", code: "SM" },
  { name: "Sălaj", code: "SJ" },
  { name: "Sibiu", code: "SB" },
  { name: "Suceava", code: "SV" },
  { name: "Teleorman", code: "TR" },
  { name: "Timiș", code: "TM" },
  { name: "Tulcea", code: "TL" },
  { name: "Vaslui", code: "VS" },
  { name: "Vâlcea", code: "VL" },
  { name: "Vrancea", code: "VN" },
].map((j) => ({ name: j.name === "Bucharest" ? "București" : j.name, code: j.code }));

// Pentru București, ColetOnline folosește sectoarele ca "județ" (Sectorul 1-6, coduri S1-S6).
// Sectorul se deduce din primele 2 cifre ale codului poștal (01xxxx -> S1 ... 06xxxx -> S6).
export function sectorBucuresti(codPostal: string): { county: string; countyCode: string } | null {
  const m = codPostal.trim().match(/^0([1-6])/);
  if (!m) return null;
  const n = m[1];
  return { county: `Sectorul ${n}`, countyCode: `S${n}` };
}
