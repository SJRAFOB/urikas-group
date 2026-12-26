import { SiteShell } from "@/components/SiteShell";
import { getSiteMetadata } from "@/config/metadata";

export const generateMetadata = () => getSiteMetadata("ice-haven");

export default function IceHavenLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell site="ice-haven">{children}</SiteShell>;
}
