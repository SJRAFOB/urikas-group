export type ProductUnit = "kg" | "basket" | "bag" | "bunch" | "piece";
export type ProductStatus = "available" | "coming_soon" | "out_of_stock";

export type FarmProduct = {
  /** Sert aussi de nom d'image et de clé de texte. */
  id: "peppers" | "bell-peppers" | "tomatoes" | "corn" | "plantains";
  /** Prix en naira. null : pas encore connu. */
  price: number | null;
  unit: ProductUnit | null;
  status: ProductStatus;
};

/**
 * Données provisoires, remplacées par Firestore à l'étape 2.
 * TODO: prix, unités et disponibilités à confirmer avec les propriétaires.
 */
export const farmProducts: FarmProduct[] = [
  { id: "peppers", price: null, unit: "kg", status: "available" },
  { id: "bell-peppers", price: null, unit: null, status: "available" },
  { id: "tomatoes", price: null, unit: null, status: "available" },
  { id: "corn", price: null, unit: null, status: "available" },
  { id: "plantains", price: null, unit: null, status: "available" },
];

export function formatNaira(amount: number, locale: string): string {
  return `₦${new Intl.NumberFormat(locale).format(amount)}`;
}
