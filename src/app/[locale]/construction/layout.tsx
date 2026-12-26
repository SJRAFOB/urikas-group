import { useTranslations } from "next-intl";
import { SiteShell } from "@/components/SiteShell";
import { getSiteMetadata } from "@/config/metadata";
import { getHomePath } from "@/config/routing";

const sectionIds = ["services", "projects", "quote", "contact"] as const;

export const generateMetadata = () => getSiteMetadata("construction");

export default function ConstructionLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("construction.nav");

  return (
    <SiteShell site="construction" sections={sectionIds.map((id) => ({ href: `${getHomePath("construction")}#${id}`, label: t(id) }))}>
      {children}
    </SiteShell>
  );
}
