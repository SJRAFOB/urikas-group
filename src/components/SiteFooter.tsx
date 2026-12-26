import { useTranslations } from "next-intl";
import { getSiteUrl } from "@/config/routing";
import { businessIds, sites, type SiteId } from "@/config/sites";
import { BusinessLinks } from "./BusinessLinks";

const PORTFOLIO_URL = "https://sjrafob.github.io";

export function SiteFooter({ site }: { site: SiteId }) {
  const t = useTranslations();

  return (
    <footer className="mt-20">
      {/* Les quatre bandes du logo Urikas Group. */}
      <div aria-hidden className="flex h-3">
        {businessIds.map((id) => (
          <span
            key={id}
            className="flex-1"
            style={{ background: id === "construction" ? sites[id].brandDark : sites[id].brand }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10">
        {site !== "admin" && (
          <BusinessLinks currentSite={site} className="mb-10 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:flex lg:justify-between" />
        )}
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 text-sm">
          {site !== "group" && (
            <a href={getSiteUrl("group")} className="underline underline-offset-4">
              {t("footer.partOfGroup")}
            </a>
          )}
          <p>
            {t.rich("footer.credit", {
              link: (chunks) => (
                <a
                  href={PORTFOLIO_URL}
                  target="_blank"
                  rel="noopener"
                  className="font-semibold underline underline-offset-4"
                >
                  {chunks}
                </a>
              ),
            })}
          </p>
        </div>
      </div>
    </footer>
  );
}
