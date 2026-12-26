import { useLocale, useTranslations } from "next-intl";
import { SiteShell } from "@/components/SiteShell";
import { getSiteMetadata } from "@/config/metadata";
import { getHomePath } from "@/config/routing";

const sectionIds = ["to-rent", "to-buy", "visit", "contact"] as const;

export const generateMetadata = () => getSiteMetadata("real-estate");

export default function RealEstateLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("realEstate.nav");
  const home = getHomePath("real-estate", useLocale());

  return (
    <SiteShell site="real-estate" sections={sectionIds.map((id) => ({ href: `${home}#${id}`, label: t(id) }))}>
      {children}
    </SiteShell>
  );
}
