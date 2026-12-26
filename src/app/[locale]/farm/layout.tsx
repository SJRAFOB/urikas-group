import { useTranslations } from "next-intl";
import { SiteShell } from "@/components/SiteShell";
import { getSiteMetadata } from "@/config/metadata";

const sectionIds = ["products", "poultry", "how-to-order", "restaurants", "our-farm", "market", "contact"] as const;

export const generateMetadata = () => getSiteMetadata("farm");

export default function FarmLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("farm.nav");

  return (
    <SiteShell site="farm" sections={sectionIds.map((id) => ({ href: `/#${id}`, label: t(id) }))}>
      {children}
    </SiteShell>
  );
}
