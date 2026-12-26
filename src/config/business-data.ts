import { whatsappNumber } from "./contact";
import { getAssetPath, getSiteUrl } from "./routing";
import { businessIds, sites, type SiteId } from "./sites";

/** Catégorie de chaque site dans le vocabulaire de Google (schema.org). */
const types: Record<Exclude<SiteId, "admin">, string> = {
  group: "Organization",
  farm: "LocalBusiness",
  "ice-haven": "LocalBusiness",
  "real-estate": "RealEstateAgent",
  construction: "GeneralContractor",
};

/**
 * Fiche de l'entreprise, lue par Google et invisible sur la page.
 * Seulement des informations confirmées. TODO: rue, horaires et prix quand on les aura.
 */
export function getBusinessData(site: Exclude<SiteId, "admin">, name: string, description: string) {
  const url = getSiteUrl(site);
  const file = (path: string) => new URL(getAssetPath(path), url).href;
  const link = (id: SiteId) => ({ "@id": `${getSiteUrl(id)}#business` });

  return {
    "@context": "https://schema.org",
    "@type": types[site],
    ...link(site),
    name,
    description,
    url,
    logo: file(`/logos/${sites[site].logo}/icon-512.png`),
    image: file(`/share/${sites[site].logo}.jpg`),
    ...(whatsappNumber && { telephone: whatsappNumber }),
    address: { "@type": "PostalAddress", addressLocality: "Ibadan", addressCountry: "NG" },
    ...(site === "group" ? { subOrganization: businessIds.map(link) } : { parentOrganization: link("group") }),
  };
}
