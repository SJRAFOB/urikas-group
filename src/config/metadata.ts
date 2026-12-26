import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getSiteUrl } from "./routing";
import { sites, type SiteId } from "./sites";

/** Titre, description et icônes propres à chaque site. */
export async function getSiteMetadata(site: SiteId): Promise<Metadata> {
  const t = await getTranslations("sites");
  const name = t(`${site}.name`);
  const description = t(`${site}.summary`);
  const logos = `/logos/${sites[site].logo}`;

  return {
    metadataBase: new URL(getSiteUrl(site)),
    title: { default: name, template: `%s | ${name}` },
    description,
    // Aperçu affiché quand le lien est partagé sur WhatsApp ou Facebook.
    openGraph: {
      type: "website",
      siteName: name,
      title: name,
      description,
      url: "/",
      images: [{ url: `/share/${sites[site].logo}.jpg`, width: 1200, height: 630, alt: name }],
    },
    twitter: { card: "summary_large_image" },
    icons: {
      icon: [
        { url: `${logos}/favicon-32.png`, sizes: "32x32" },
        { url: `${logos}/icon-192.png`, sizes: "192x192" },
      ],
      apple: `${logos}/apple-touch-icon-180.png`,
    },
    // L'espace d'administration ne doit pas apparaître dans Google.
    robots: site === "admin" ? { index: false, follow: false } : undefined,
  };
}
