/** Prix unitaires du récap CLC-2026-003 (par convive). */

export const RECAP_UNIT_PRICES: Record<string, number> = {
  nems: 0.84,
  "beignets mais": 0.65,
  "beignets de mais": 0.65,
  "mini pizza": 1,
  "mini burger": 1.5,
  "crepes sucrees": 0.65,
  "poulet braise": 1.25,
  "porc saute": 1.25,
  "poisson braise": 1.9,
  eru: 2.2,
  "frites de plantain": 2.5,
  "plantain frit": 2.5,
  thieboudienne: 0.65,
  miondo: 0.84,
  fufu: 0.65,
  cocktail: 1.25,
  "jus de folere": 0.75,
};

export function normalizeDishName(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function recapPriceFor(name: string): number | undefined {
  return RECAP_UNIT_PRICES[normalizeDishName(name)];
}
