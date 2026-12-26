/** Location ou vente. */
export type ListingOffer = "rent" | "sale";

export type Listing = {
  /** Clé de texte. */
  id: "smallHouse" | "street" | "courtyardHouse" | "whiteHouse";
  offer: ListingOffer;
  status: "available" | "rented" | "sold";
  photo: string;
};

/**
 * Exemples de mise en page : ces maisons n'appartiennent pas au groupe.
 * TODO: les remplacer par les vraies annonces (accord du propriétaire, quartier, chambres, prix, photos).
 */
export const listings: Listing[] = [
  { id: "smallHouse", offer: "rent", status: "available", photo: "/images/real-estate/small-house.webp" },
  { id: "street", offer: "rent", status: "available", photo: "/images/real-estate/street.webp" },
  { id: "courtyardHouse", offer: "sale", status: "available", photo: "/images/real-estate/courtyard-house.webp" },
  { id: "whiteHouse", offer: "sale", status: "available", photo: "/images/real-estate/white-house.webp" },
];

/** Une maison louée ou vendue disparaît du site. */
export function getAvailableListings(offer: ListingOffer, all: Listing[] = listings): Listing[] {
  return all.filter((listing) => listing.offer === offer && listing.status === "available");
}
