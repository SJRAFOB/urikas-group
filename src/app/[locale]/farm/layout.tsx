import { SiteShell } from "@/components/SiteShell";
import { getSiteMetadata } from "@/config/metadata";

export const generateMetadata = () => getSiteMetadata("farm");

export default function FarmLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell site="farm">{children}</SiteShell>;
}
