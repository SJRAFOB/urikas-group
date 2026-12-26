import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { getWhatsAppUrl, whatsappNumber } from "@/config/contact";
import { sites, type SiteId } from "@/config/sites";
import { BusinessLinks } from "./BusinessLinks";
import { GroupStripe } from "./GroupStripe";
import { SectionMenu } from "./SectionMenu";
import { WhatsAppIcon } from "./WhatsAppIcon";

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
      {/* Ordinateur : deux colonnes égales sur les côtés, donc le menu reste au milieu. */}
      <div className="mx-auto flex min-h-19 max-w-6xl items-center justify-between gap-4 px-4 py-2 lg:grid lg:grid-cols-[1fr_auto_1fr]">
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

        {sections.length > 0 && (
          <nav aria-label={t("navigation.sections")} className="hidden lg:col-start-2 lg:block">
            <ul className="flex gap-4 text-sm font-medium xl:gap-5">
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

        <div className="flex shrink-0 items-center gap-2 lg:col-start-3 lg:justify-self-end">
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white sm:px-4 lg:px-0 xl:px-4"
            >
              <WhatsAppIcon />
              {/* Téléphone et petit ordinateur : icône seule, le texte reste lu par les lecteurs d'écran. */}
              <span className="sr-only sm:not-sr-only lg:sr-only xl:not-sr-only">{t("navigation.whatsapp")}</span>
            </a>
          )}

          <button
            type="button"
            popoverTarget="business-menu"
            className="min-h-11 rounded-md bg-brand-dark px-3 text-sm whitespace-nowrap xl:px-4 font-semibold text-white hover:bg-ink"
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
