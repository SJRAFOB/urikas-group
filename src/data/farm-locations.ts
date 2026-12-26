export type FarmLocation = {
  /** Clé de texte. */
  id: "main" | "second";
  latitude: number;
  longitude: number;
  photo: string;
};

/**
 * Fermes affichées publiquement, avec l'accord du client.
 * TODO: la petite ferme de la maison, quand sa position sera envoyée.
 * Vérifier d'abord si on peut la publier : elle est à côté d'un domicile.
 */
export const farmLocations: FarmLocation[] = [
  { id: "main", latitude: 7.1429, longitude: 3.7948, photo: "/images/farm/field-rows-day.webp" },
  { id: "second", latitude: 7.1557, longitude: 3.7875, photo: "/images/farm/second-farm.webp" },
];

/** Ouvre le lieu dans Google Maps. Rien n'est chargé depuis Google avant le clic. */
export function getMapUrl({ latitude, longitude }: Pick<FarmLocation, "latitude" | "longitude">): string {
  return `https://www.google.com/maps/search/?api=1&query=${latitude}%2C${longitude}`;
}
