import type { CSSProperties, ReactNode } from "react";
import { useTranslations } from "next-intl";
import { sites, type SiteId } from "@/config/sites";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** Cadre commun à tous les sites. Fixe aussi les couleurs de la société. */
export function SiteShell({ site, children }: { site: SiteId; children: ReactNode }) {
  const t = useTranslations("navigation");
  const colors = { "--brand": sites[site].brand, "--brand-dark": sites[site].brandDark } as CSSProperties;

  return (
    <div style={colors} className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:bg-white focus:p-3"
      >
        {t("skipToContent")}
      </a>
      <SiteHeader site={site} />
      <main id="content" className="flex-1">
        {children}
      </main>
      <SiteFooter site={site} />
    </div>
  );
}
