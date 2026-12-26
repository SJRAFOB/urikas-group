import { useTranslations } from "next-intl";
import { SiteShell } from "@/components/SiteShell";
import { getSiteMetadata } from "@/config/metadata";
import { getHomePath } from "@/config/routing";

const sectionIds = ["needs", "photos", "about", "contact"] as const;

export const generateMetadata = () => getSiteMetadata("group");

export default function GroupLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("group.nav");

  return (
    <SiteShell site="group" sections={sectionIds.map((id) => ({ href: `${getHomePath("group")}#${id}`, label: t(id) }))}>
      {children}
    </SiteShell>
  );
}
