import { SiteShell } from "@/components/SiteShell";
import { getSiteMetadata } from "@/config/metadata";

export const generateMetadata = () => getSiteMetadata("construction");

export default function ConstructionLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell site="construction">{children}</SiteShell>;
}
