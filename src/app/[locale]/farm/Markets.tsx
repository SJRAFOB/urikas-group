import { useTranslations } from "next-intl";
import { Todo } from "@/components/Todo";
import { getMarketUrl, markets } from "@/data/markets";

/** Marchés où acheter les produits, en grand : c'est l'information que le client cherche. */
export function Markets() {
  const t = useTranslations("farm.market");
  const todo = useTranslations("todo");

  return (
    <section id="market" className="bg-brand-dark text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">{t("title")}</h2>
          <p className="mt-5 max-w-[40ch] text-lg leading-relaxed">{t("body")}</p>
          <p className="mt-6">
            <Todo>{todo("marketDays")}</Todo>
          </p>
        </div>
        <ul className="grid gap-3">
          {markets.map((market) => (
            <li
              key={market.id}
              className="flex flex-col gap-4 bg-white p-5 text-ink sm:flex-row sm:items-center sm:justify-between md:p-6"
            >
              <h3 className="text-2xl font-bold tracking-tight md:text-3xl">{t(`items.${market.id}`)}</h3>
              <a
                href={getMarketUrl(market)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("findOnMapOf", { name: t(`items.${market.id}`) })}
                className="inline-flex min-h-12 shrink-0 items-center self-start rounded-md bg-accent px-6 font-semibold text-white hover:bg-ink sm:self-auto"
              >
                {t("findOnMap")}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
