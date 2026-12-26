import { SiteShell } from "@/components/SiteShell";
import { getSiteMetadata } from "@/config/metadata";

export const generateMetadata = () => getSiteMetadata("real-estate");

export default function RealEstateLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell site="real-estate">{children}</SiteShell>;
}
