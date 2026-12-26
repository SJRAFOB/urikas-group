export type ProductUnit = "kg" | "basket" | "bag" | "bunch" | "piece";
export type ProductStatus = "available" | "coming_soon" | "out_of_stock";

export type FarmProduct = {
  /** Sert aussi de nom d'image et de clé de texte. */
  id: "peppers" | "bell-peppers" | "tomatoes" | "corn" | "plantains" | "cucumbers" | "watermelons";
  /** Prix en naira. null : pas encore connu. */
  price: number | null;
  unit: ProductUnit | null;
  /** null : pas encore confirmée. */
  status: ProductStatus | null;
  /** Couleur de fond de la fiche, tirée du produit. */
  color: string;
};

/**
 * Données provisoires, remplacées par Firestore à l'étape 2.
 * TODO: prix, unités et disponibilités à confirmer avec les propriétaires.
 */
export const farmProducts: FarmProduct[] = [
  { id: "peppers", price: null, unit: "kg", status: null, color: "#F9D3CB" },
  { id: "tomatoes", price: null, unit: null, status: null, color: "#FBC4B8" },
  { id: "plantains", price: null, unit: null, status: null, color: "#AFD27F" },
  { id: "cucumbers", price: null, unit: null, status: null, color: "#CBE5B0" },
  { id: "watermelons", price: null, unit: null, status: null, color: "#F8B9BD" },
  { id: "corn", price: null, unit: null, status: null, color: "#FAD98B" },
  { id: "bell-peppers", price: null, unit: null, status: null, color: "#FFE79A" },
];

/** Élevage : présenté sur le site, sans prix ni panier pour l'instant. */
export const poultry = ["chickens", "turkeys", "ducks"] as const;

export function formatNaira(amount: number, locale: string): string {
  return `₦${new Intl.NumberFormat(locale).format(amount)}`;
}
