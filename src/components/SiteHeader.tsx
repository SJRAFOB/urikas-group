import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { sites, type SiteId } from "@/config/sites";
import { BusinessLinks } from "./BusinessLinks";

export function SiteHeader({ site }: { site: SiteId }) {
  const t = useTranslations();
  const name = t(`sites.${site}.name`);
  const logos = `/logos/${sites[site].logo}`;

  return (
    <header className="mx-auto flex min-h-19 w-full max-w-6xl items-center justify-between gap-4 px-4 py-3">
      <Link href="/" aria-label={t("navigation.home", { site: name })} className="flex items-center gap-3">
        {/* Téléphone : icône et nom en texte. Ordinateur : logo horizontal. */}
        <Image
          src={`${logos}/icone-1024.png`}
          alt=""
          width={40}
          height={40}
          className={site === "admin" ? "" : "md:hidden"}
        />
        <span className={`font-bold leading-tight ${site === "admin" ? "" : "md:hidden"}`}>{name}</span>
        {site !== "admin" && (
          <Image
            src={`${logos}/logo-horizontal.png`}
            alt=""
            width={1222}
            height={399}
            sizes="200px"
            className="hidden h-13 w-auto md:block"
          />
        )}
      </Link>

      {site !== "admin" && (
        <nav aria-label={t("navigation.businesses")}>
          <button
            type="button"
            popoverTarget="business-menu"
            className="min-h-11 max-w-36 rounded-md border-2 border-ink px-3 py-1 text-sm font-semibold leading-tight hover:bg-ink hover:text-white md:max-w-none md:px-4"
          >
            {t(site === "group" ? "navigation.businesses" : "navigation.otherBusinesses")}
          </button>
          <div
            id="business-menu"
            popover="auto"
            className="menu-panel w-72 max-w-[calc(100vw-2rem)] rounded-md border-2 border-ink bg-white p-4 text-ink"
          >
            <BusinessLinks currentSite={site} className="grid gap-1" />
          </div>
        </nav>
      )}
    </header>
  );
}
