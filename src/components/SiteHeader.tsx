import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { getWhatsAppUrl, whatsappNumber } from "@/config/contact";
import { sites, type SiteId } from "@/config/sites";
import { BusinessLinks } from "./BusinessLinks";
import { GroupStripe } from "./GroupStripe";
import { SectionMenu } from "./SectionMenu";

export type SectionLink = { href: string; label: string };

/** En-tête identique sur tous les sites : seuls le logo et la couleur changent. */
export function SiteHeader({ site, sections = [] }: { site: SiteId; sections?: SectionLink[] }) {
  const t = useTranslations();
  const name = t(`sites.${site}.name`);
  const logos = `/logos/${sites[site].logo}`;
  const whatsappUrl = getWhatsAppUrl(whatsappNumber, t("contact.message", { site: name }));

  return (
    <header className="sticky top-0 z-20 bg-white">
      <GroupStripe />
      <div className="mx-auto flex min-h-19 max-w-6xl items-center justify-between gap-4 px-4 py-2">
        <Link href="/" aria-label={t("navigation.home", { site: name })} className="flex shrink items-center gap-3">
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

        <div className="flex shrink-0 items-center gap-3">
          {sections.length > 0 && (
            <nav aria-label={t("navigation.sections")} className="mr-3 hidden lg:block">
              <ul className="flex gap-5 text-[0.95rem] font-medium">
                {sections.map(({ href, label }) => (
                  <li key={href}>
                    <a href={href} className="underline-offset-8 hover:underline">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-11 items-center rounded-md border-2 border-ink px-4 text-sm font-semibold hover:bg-ink hover:text-white sm:flex lg:hidden xl:flex"
            >
              {t("navigation.whatsapp")}
            </a>
          )}

          <button
            type="button"
            popoverTarget="business-menu"
            className="min-h-11 rounded-md bg-brand-dark px-4 text-sm font-semibold text-white hover:bg-ink"
          >
            <span className="lg:hidden">{t("navigation.menu")}</span>
            <span className="hidden lg:inline">{t("navigation.businesses")}</span>
          </button>
          <div
            id="business-menu"
            popover="auto"
            className="menu-panel max-h-[calc(100dvh-6rem)] w-72 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-md border-2 border-ink bg-white p-4 text-ink"
          >
            <div className="lg:hidden">
              {sections.length > 0 && (
                <div className="mb-3 border-b-2 border-ink pb-3">
                  <SectionMenu links={sections} />
                </div>
              )}
              <p className="pb-1 text-sm">{t("navigation.businesses")}</p>
            </div>
            <BusinessLinks currentSite={site} />
          </div>
        </div>
      </div>
    </header>
  );
}
