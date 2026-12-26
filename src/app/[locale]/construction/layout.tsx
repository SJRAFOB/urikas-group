import { useLocale, useTranslations } from "next-intl";
import { SiteShell } from "@/components/SiteShell";
import { getSiteMetadata } from "@/config/metadata";
import { getHomePath } from "@/config/routing";

const sectionIds = ["services", "projects", "quote", "contact"] as const;

export const generateMetadata = () => getSiteMetadata("construction");

export default function ConstructionLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("construction.nav");
  const home = getHomePath("construction", useLocale());

  return (
    <SiteShell site="construction" sections={sectionIds.map((id) => ({ href: `${home}#${id}`, label: t(id) }))}>
      {children}
    </SiteShell>
  );
}
