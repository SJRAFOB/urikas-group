import { useLocale, useTranslations } from "next-intl";
import { SiteShell } from "@/components/SiteShell";
import { getSiteMetadata } from "@/config/metadata";
import { getHomePath } from "@/config/routing";

const sectionIds = ["products", "poultry", "how-to-order", "restaurants", "our-farm", "market", "contact"] as const;

export const generateMetadata = () => getSiteMetadata("farm");

export default function FarmLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("farm.nav");
  const home = getHomePath("farm", useLocale());

  return (
    <SiteShell site="farm" sections={sectionIds.map((id) => ({ href: `${home}#${id}`, label: t(id) }))}>
      {children}
    </SiteShell>
  );
}
