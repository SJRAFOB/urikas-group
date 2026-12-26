import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getAssetPath, getSiteUrl, isDemo } from "./routing";
import { sites, type SiteId } from "./sites";

/** Titre, description et icônes propres à chaque site. */
export async function getSiteMetadata(site: SiteId): Promise<Metadata> {
  const t = await getTranslations("sites");
  const name = t(`${site}.name`);
  const description = t(`${site}.description`);
  const logos = getAssetPath(`/logos/${sites[site].logo}`);
  const url = getSiteUrl(site);

  return {
    metadataBase: new URL(url).origin,
    title: { default: name, template: `%s | ${name}` },
    description,
    // Aperçu affiché quand le lien est partagé sur WhatsApp ou Facebook.
    openGraph: {
      type: "website",
      siteName: name,
      title: name,
      description,
      url,
      images: [{ url: new URL(getAssetPath(`/share/${sites[site].logo}.jpg`), url).href, width: 1200, height: 630, alt: name }],
    },
    twitter: { card: "summary_large_image" },
    icons: {
      icon: [
        { url: `${logos}/favicon-32.png`, sizes: "32x32" },
        { url: `${logos}/icon-192.png`, sizes: "192x192" },
      ],
      apple: `${logos}/apple-touch-icon-180.png`,
    },
    // Ni l'administration ni la démonstration ne doivent apparaître dans Google.
    robots: site === "admin" || isDemo ? { index: false, follow: false } : undefined,
  };
}
