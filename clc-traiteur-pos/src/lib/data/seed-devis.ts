import type { Devis } from "@/lib/types";

/** Devis actuel CLC-2026-003 — Réception 80 personnes. */
export const SEED_DEVIS: Devis = {
  id: "CLC-2026-003",
  clientName: "Réception 80 personnes",
  clientPhone: "",
  eventDate: "2026-12-14",
  eventType: "Réception",
  guestCount: 80,
  createdAt: "2026-12-14T12:00:00.000Z",
  status: "Brouillon",
  notes: "",
  items: [
    { dishId: 31, dishName: "Nems", quantity: 80, unitPrice: 0.84, subtotal: 67.2, section: "Apéritif" },
    { dishId: 33, dishName: "Beignets maïs", quantity: 80, unitPrice: 0.65, subtotal: 52, section: "Apéritif" },
    { dishId: 43, dishName: "Mini pizza", quantity: 80, unitPrice: 1, subtotal: 80, section: "Apéritif" },
    { dishId: 44, dishName: "Mini burger", quantity: 80, unitPrice: 1.5, subtotal: 120, section: "Apéritif" },
    { dishId: 34, dishName: "Crêpes sucrées", quantity: 80, unitPrice: 0.65, subtotal: 52, section: "Apéritif" },
    { dishId: 7, dishName: "Poulet braisé", quantity: 80, unitPrice: 1.25, subtotal: 100, section: "Buffet" },
    { dishId: 45, dishName: "Porc sauté", quantity: 80, unitPrice: 1.25, subtotal: 100, section: "Buffet" },
    { dishId: 9, dishName: "Poisson braisé", quantity: 80, unitPrice: 1.9, subtotal: 152, section: "Buffet" },
    { dishId: 2, dishName: "Eru", quantity: 80, unitPrice: 2.2, subtotal: 176, section: "Buffet" },
    { dishId: 15, dishName: "Frites de plantain", quantity: 80, unitPrice: 2.5, subtotal: 200, section: "Buffet" },
    { dishId: 46, dishName: "Thiéboudienne", quantity: 80, unitPrice: 0.65, subtotal: 52, section: "Buffet" },
    { dishId: 47, dishName: "Miondo", quantity: 80, unitPrice: 0.84, subtotal: 67.2, section: "Buffet" },
    { dishId: 48, dishName: "Fufu", quantity: 80, unitPrice: 0.65, subtotal: 52, section: "Buffet" },
    { dishId: 49, dishName: "Cocktail", quantity: 80, unitPrice: 1.25, subtotal: 100, section: "Boisson" },
    { dishId: 50, dishName: "Jus de foléré", quantity: 80, unitPrice: 0.75, subtotal: 60, section: "Boisson" },
  ],
  totalHT: 1430.4,
  totalTTC: 1716.48,
};

export function ensureSeedDevis(list: unknown): Devis[] {
  const devis = Array.isArray(list) ? [...(list as Devis[])] : [];
  const idx = devis.findIndex((d) => d?.id === SEED_DEVIS.id);
  if (idx === -1) {
    devis.unshift(SEED_DEVIS);
  } else {
    const current = devis[idx];
    devis[idx] = {
      ...SEED_DEVIS,
      createdAt: current.createdAt || SEED_DEVIS.createdAt,
      status: current.status || SEED_DEVIS.status,
    };
  }
  return devis;
}
