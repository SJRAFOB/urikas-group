import type { CSSProperties, ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { getBusinessData } from "@/config/business-data";
import { getAssetPath } from "@/config/routing";
import { sites, type SiteId } from "@/config/sites";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader, type SectionLink } from "./SiteHeader";
import { WhatsAppFloatingButton } from "./WhatsAppFloatingButton";

/** Cadre commun à tous les sites. Fixe aussi les couleurs de la société. */
export function SiteShell({
  site,
  sections,
  children,
}: {
  site: SiteId;
  /** Liens vers les parties de la page, affichés dans l'en-tête. */
  sections?: SectionLink[];
  children: ReactNode;
}) {
  const t = useTranslations("navigation");
  const texts = useTranslations("sites");
  const locale = useLocale();
  const { brand, brandDark, accent, background, logo } = sites[site];
  const style = {
    "--brand": brand,
    "--brand-dark": brandDark,
    "--accent": accent,
    backgroundColor: background,
    // Motif tiré du logo, répété sur toute la page.
    backgroundImage: `url(${getAssetPath(`/images/patterns/${logo}.svg`)})`,
  } as CSSProperties;
  const businessData = site !== "admin" && getBusinessData(site, texts(`${site}.name`), texts(`${site}.description`), locale);

  return (
    <div style={style} className="flex min-h-dvh flex-col">
      {businessData && (
        // « < » est échappé : un texte ne peut pas fermer la balise script.
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData).replace(/</g, "\\u003c") }}
        />
      )}
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded-full focus:bg-white focus:p-3"
      >
        {t("skipToContent")}
      </a>
      <SiteHeader site={site} sections={sections} />
      <main id="content" className="flex-1">
        {children}
      </main>
      <SiteFooter site={site} />
      {/* L'admin est réservé à l'équipe : pas de bouton client. */}
      {site !== "admin" && <WhatsAppFloatingButton site={site} />}
    </div>
  );
}
