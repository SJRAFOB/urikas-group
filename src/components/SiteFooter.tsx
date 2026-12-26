import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { getWhatsAppUrl, whatsappNumber } from "@/config/contact";
import { getSiteUrl } from "@/config/routing";
import { getLinkedSites, sites, type SiteId } from "@/config/sites";
import { GroupStripe } from "./GroupStripe";
import { Todo } from "./Todo";

const PORTFOLIO_URL = "https://sjrafob.github.io";

/** Pied de page identique sur tous les sites : seule la couleur de fond change. */
export function SiteFooter({ site }: { site: SiteId }) {
  const t = useTranslations();
  const locale = useLocale();
  const name = t(`sites.${site}.name`);
  const whatsappUrl = getWhatsAppUrl(whatsappNumber, t("contact.message", { site: name }));

  return (
    <footer className="mt-24">
      {/* Une case par site, dans sa couleur. L'accueil du groupe remplace la société affichée. */}
      <nav aria-label={t("navigation.businesses")}>
        <ul className="rise-list grid grid-cols-2 gap-3 px-3 sm:gap-4 sm:px-4 lg:grid-cols-4">
          {getLinkedSites(site).map((id) => (
            <li key={id} className="lift flex flex-col overflow-clip rounded-card" style={{ background: sites[id].tile, color: sites[id].onTile }}>
              {id === "group" && <GroupStripe />}
              <a
                href={getSiteUrl(id, locale)}
                className="flex min-h-32 flex-1 items-end p-3 text-[clamp(1rem,5vw,1.25rem)] font-bold leading-tight underline-offset-4 rounded-card outline-offset-[-6px] hover:underline focus-visible:outline-current sm:p-6 lg:min-h-40"
              >
                {t(`sites.${id}.name`)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="panel-top mt-4 bg-brand-dark text-white">
        {/* Espace en bas : le bouton flottant ne cache ni le texte ni la signature. */}
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-26">
          <div className="grid gap-10 md:grid-cols-[1.6fr_1fr]">
            <div className="flex items-start gap-5">
              {/* Fond blanc : certains logos se voient mal sur une couleur sombre. */}
              <span className="u-shape shrink-0 bg-white px-3 pt-3 pb-5">
                <Image src={`/logos/${sites[site].logo}/icone-1024.png`} alt="" width={48} height={48} />
              </span>
              <div>
                <p className="text-xl font-bold">{name}</p>
                <p className="mt-2 max-w-[44ch] leading-relaxed">{t(`sites.${site}.summary`)}</p>
              </div>
            </div>
            <div>
              <p className="text-xl font-bold">{t("footer.contact")}</p>
              <address className="mt-2 grid justify-items-start gap-2 not-italic">
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline underline-offset-4 focus-visible:outline-white"
                  >
                    {t("navigation.whatsapp")} {whatsappNumber}
                  </a>
                ) : (
                  <Todo>{t("todo.whatsapp")}</Todo>
                )}
                {t("footer.location")}
              </address>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-white/40 pt-6 text-sm">
            <a href={getSiteUrl("group", locale)} className="underline-offset-4 hover:underline focus-visible:outline-white">
              {t("footer.copyright")}
            </a>
            <p>
              {t.rich("footer.credit", {
                link: (chunks) => (
                  <a
                    href={PORTFOLIO_URL}
                    target="_blank"
                    rel="noopener"
                    className="font-semibold underline underline-offset-4 focus-visible:outline-white"
                  >
                    {chunks}
                  </a>
                ),
              })}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
