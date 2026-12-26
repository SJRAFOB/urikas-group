import { defaultLocale, locales, type Locale } from "@/i18n/locales";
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

  // L'anglais n'a pas de préfixe. Les autres langues en ont un (ex. /fr/products).
  const prefixed = locales.find((locale) => locale !== defaultLocale && locale === segments[0]);
  if (prefixed) segments.shift();

  return "/" + [prefixed ?? defaultLocale, site, ...segments].join("/");
}

/**
 * Démonstration GitHub Pages : un seul domaine, donc une société par dossier
 * (/urikas-group/farm/). Vide sur le vrai site, qui utilise les sous-domaines.
 */
const demoBasePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const isDemo = demoBasePath !== "";

/** Chemin d'un fichier de public/, à utiliser hors de next/image. */
export function getAssetPath(path: string, basePath = demoBasePath): string {
  return `${basePath}${path}`;
}

/** Chemin de l'accueil d'un site, depuis ce même site. L'anglais n'a pas de préfixe. */
export function getHomePath(site: SiteId, locale: Locale, basePath = demoBasePath): string {
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  if (!basePath) return prefix || "/";

  const { subdomain } = sites[site];
  return `${basePath}${prefix}/${subdomain ? `${subdomain}/` : ""}`;
}

/** Adresse publique d'un site, pour les liens d'une société à l'autre. Garde la langue du visiteur. */
export function getSiteUrl(
  site: SiteId,
  locale: Locale,
  rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || "localhost:3000",
  basePath = demoBasePath,
): string {
  if (basePath) return `https://${rootDomain}${getHomePath(site, locale, basePath)}`;

  const { subdomain } = sites[site];
  const protocol = /^localhost(:|$)/.test(rootDomain) ? "http" : "https";
  return `${protocol}://${subdomain ? `${subdomain}.` : ""}${rootDomain}${locale === defaultLocale ? "" : getHomePath(site, locale, "")}`;
}
