import { SiteShell } from "@/components/SiteShell";
import { getSiteMetadata } from "@/config/metadata";

export const generateMetadata = () => getSiteMetadata("group");

export default function GroupLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell site="group">{children}</SiteShell>;
}
