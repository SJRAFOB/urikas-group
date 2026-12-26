import { useTranslations } from "next-intl";
import { SiteShell } from "@/components/SiteShell";
import { getSiteMetadata } from "@/config/metadata";

const sectionIds = ["ice-blocks", "delivery", "how-to-order", "businesses", "contact"] as const;

export const generateMetadata = () => getSiteMetadata("ice-haven");

export default function IceHavenLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("iceHaven.nav");

  return (
    <SiteShell site="ice-haven" sections={sectionIds.map((id) => ({ href: `/#${id}`, label: t(id) }))}>
      {children}
    </SiteShell>
  );
}
