import { defaultLocale, locales } from "@/i18n/locales";
import { sites, type SiteId } from "./sites";

const siteIds = Object.keys(sites) as SiteId[];

/** Trouve le site à afficher à partir de l'adresse demandée (en-tête Host). */
export function getSiteFromHost(host: string | null): SiteId {
  const subdomain = (host ?? "").toLowerCase().replace(/^www\./, "").split(".")[0];
  // Une adresse inconnue affiche le site du groupe.
  return siteIds.find((id) => sites[id].subdomain === subdomain) ?? "group";
}

/**
 * Traduit une adresse publique en chemin interne de src/app.
 * Exemple : farm.domaine.com/products devient /en/farm/products.
 */
export function getInternalPath(host: string | null, pathname: string): string {
  const site = getSiteFromHost(host);
  const segments = pathname.split("/").filter(Boolean);

  // L'anglais n'a pas de préfixe. Les autres langues en auront un (ex. /fr/products).
  const prefixed = locales.find((locale) => locale !== defaultLocale && locale === segments[0]);
  if (prefixed) segments.shift();

  return "/" + [prefixed ?? defaultLocale, site, ...segments].join("/");
}

/** Adresse publique d'un site, pour les liens d'une société à l'autre. */
export function getSiteUrl(
  site: SiteId,
  rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || "localhost:3000",
): string {
  const { subdomain } = sites[site];
  const protocol = /^localhost(:|$)/.test(rootDomain) ? "http" : "https";
  return `${protocol}://${subdomain ? `${subdomain}.` : ""}${rootDomain}`;
}
