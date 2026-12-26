import { useLocale, useTranslations } from "next-intl";
import { SiteShell } from "@/components/SiteShell";
import { getSiteMetadata } from "@/config/metadata";
import { getHomePath } from "@/config/routing";

const sectionIds = ["needs", "photos", "about", "contact"] as const;

export const generateMetadata = () => getSiteMetadata("group");

export default function GroupLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("group.nav");
  const home = getHomePath("group", useLocale());

  return (
    <SiteShell site="group" sections={sectionIds.map((id) => ({ href: `${home}#${id}`, label: t(id) }))}>
      {children}
    </SiteShell>
  );
}
