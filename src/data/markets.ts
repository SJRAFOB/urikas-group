export type Market = {
  /** Clé de texte. */
  id: "bodija" | "ogere" | "ojaOba";
  /** Recherche ouverte dans Google Maps. */
  search: string;
};

/**
 * Marchés où des revendeurs vendent les produits de la ferme. La ferme n'y a pas de stand.
 * Photos : public/images/markets/<id>.webp. Seule celle de Bodija montre avec certitude le bon marché.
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
