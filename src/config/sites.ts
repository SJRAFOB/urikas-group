/**
 * Source unique d'information sur les sites du groupe.
 * Pour ajouter une société : une entrée ici, un dossier dans src/app/[locale]/,
 * un dossier dans public/logos/ et ses textes dans messages/.
 */
export const BRAND_NAME = "Urikas";

export type SiteId =
  | "group"
  | "farm"
  | "ice-haven"
  | "real-estate"
  | "construction"
  | "admin";

/** Les quatre sociétés, dans l'ordre d'affichage du menu. */
export const businessIds = ["farm", "ice-haven", "real-estate", "construction"] as const;

export type BusinessId = (typeof businessIds)[number];

type SiteConfig = {
  /** Partie de l'adresse avant le domaine. Vide pour le site du groupe. */
  subdomain: string;
  /** Dossier dans public/logos/. */
  logo: string;
  /** Couleur officielle du logo : décor uniquement. */
  brand: string;
  /** Version assez foncée pour porter du texte blanc. */
  brandDark: string;
  /** Couleur des boutons d'action, avec texte blanc. */
  accent: string;
  /** Fond de page, sous le motif de public/images/patterns/. */
  background: string;
  /** Fond et texte de la case de la société. Orange foncé pour Real Estate : le texte blanc reste lisible. */
  tile: string;
  onTile: string;
};

export const sites: Record<SiteId, SiteConfig> = {
  group: {
    subdomain: "", logo: "group",
    brand: "#2B2B2B", brandDark: "#2B2B2B", accent: "#2B2B2B",
    background: "#F3F5F6",
    tile: "#2B2B2B", onTile: "#FFFFFF",
  },
  farm: {
    subdomain: "farm", logo: "farm",
    brand: "#1F6F3F", brandDark: "#1F6F3F", accent: "#C22A1C",
    background: "#E3F0D3",
    tile: "#1F6F3F", onTile: "#FFFFFF",
  },
  "ice-haven": {
    subdomain: "icehaven", logo: "ice-haven",
    brand: "#3BA7D9", brandDark: "#14597A", accent: "#14597A",
    background: "#E0F2FA",
    tile: "#3BA7D9", onTile: "#2B2B2B",
  },
  "real-estate": {
    subdomain: "realestate", logo: "real-estate",
    brand: "#C4622D", brandDark: "#9C4518", accent: "#9C4518",
    background: "#FCEADF",
    tile: "#B85726", onTile: "#FFFFFF",
  },
  construction: {
    subdomain: "construction", logo: "construction",
    brand: "#E8A317", brandDark: "#2B2B2B", accent: "#2B2B2B",
    background: "#FDF0CF",
    tile: "#E8A317", onTile: "#2B2B2B",
  },
  admin: {
    subdomain: "admin", logo: "group",
    brand: "#2B2B2B", brandDark: "#2B2B2B", accent: "#2B2B2B",
    background: "#F3F5F6",
    tile: "#2B2B2B", onTile: "#FFFFFF",
  },
};

/**
 * Sites proposés dans le menu et le pied de page.
 * La société affichée est remplacée par l'accueil du groupe.
 */
export function getLinkedSites(currentSite: SiteId): SiteId[] {
  return businessIds.map((id) => (id === currentSite ? "group" : id));
}
