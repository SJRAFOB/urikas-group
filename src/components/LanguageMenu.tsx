import { useLocale, useTranslations } from "next-intl";
import { getHomePath } from "@/config/routing";
import type { SiteId } from "@/config/sites";
import { localeNames, locales } from "@/i18n/locales";

/** Choix de la langue : ouvre la même page dans une autre langue. */
export function LanguageMenu({ site }: { site: SiteId }) {
  const t = useTranslations("navigation");
  const current = useLocale();

  return (
    <>
      <button
        type="button"
        popoverTarget="language-menu"
        aria-label={`${t("language")}: ${localeNames[current]}`}
        className="press flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-2 text-sm font-semibold outline-2 -outline-offset-2 outline-ink hover:bg-ink hover:text-white"
      >
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5 max-sm:hidden">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" />
        </svg>
        <span className="uppercase">{current}</span>
      </button>
      <div
        id="language-menu"
        popover="auto"
        className="menu-panel w-56 max-w-[calc(100vw-2rem)] rounded-card border-2 border-ink bg-white p-4 text-ink"
      >
        <p className="pb-1 text-sm">{t("language")}</p>
        <ul>
          {locales.map((locale) => (
            <li key={locale}>
              <a
                href={getHomePath(site, locale)}
                lang={locale}
                hrefLang={locale}
                aria-current={locale === current ? "true" : undefined}
                className="flex min-h-11 items-center justify-between font-medium underline-offset-4 hover:underline aria-[current]:font-bold"
              >
                {localeNames[locale]}
                {locale === current && <span aria-hidden>✓</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
