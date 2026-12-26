export type Market = {
  /** Clé de texte. */
  id: "bodija" | "ogere" | "ojaOba";
  /** Recherche ouverte dans Google Maps. */
  search: string;
};

/**
 * Marchés où les produits de la ferme sont vendus.
 * TODO: jours, heures et emplacement du stand dans chaque marché.
 */
export const markets: Market[] = [
  { id: "bodija", search: "Bodija Market, Ibadan" },
  { id: "ogere", search: "Ogere market, Nigeria" },
  { id: "ojaOba", search: "Oja Oba market, Ibadan" },
];

/** Cherche le marché dans Google Maps. Rien n'est chargé depuis Google avant le clic. */
export function getMarketUrl({ search }: Pick<Market, "search">): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(search)}`;
}
