import { SiteShell } from "@/components/SiteShell";
import { getSiteMetadata } from "@/config/metadata";

export const generateMetadata = () => getSiteMetadata("admin");

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell site="admin">{children}</SiteShell>;
}
