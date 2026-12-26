import Image from "next/image";
import { useTranslations } from "next-intl";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getMarketUrl, markets } from "@/data/markets";

/** Marchés où des revendeurs vendent les produits : le nom en grand, sur une photo de marché. */
export function Markets() {
  const t = useTranslations("farm.market");

  return (
    <section id="market" className="panel bg-brand-dark text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:py-20 lg:grid-cols-[1fr_1.8fr] lg:gap-14">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">{t("title")}</h2>
          <p className="mt-5 max-w-[40ch] text-lg leading-relaxed">{t("body")}</p>
          <h3 className="mt-10 text-xl font-bold md:text-2xl">{t("resell.title")}</h3>
          <p className="mt-2 max-w-[40ch] leading-relaxed">{t("resell.body")}</p>
          <div className="mt-5">
            <WhatsAppButton message={t("resell.message")} label={t("resell.action")} />
          </div>
          <p className="mt-10 max-w-[40ch] text-sm">{t("photoNote")}</p>
        </div>
        <ul className="rise-list grid gap-4">
          {markets.map((market) => (
            <li key={market.id} className="photo-zoom relative flex min-h-56 items-end overflow-clip rounded-card md:min-h-64">
              <Image
                src={`/images/markets/${market.id}.webp`}
                alt=""
                fill
                sizes="(min-width: 1024px) 690px, 100vw"
                className="photo-drift object-cover object-[50%_85%]"
              />
              {/* Voile sombre en bas : le nom reste lisible, l'étal reste visible en haut. */}
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-transparent" />
              <div className="relative flex w-full flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between md:p-6">
                <h3 className="text-2xl font-bold tracking-tight md:text-3xl">{t(`items.${market.id}`)}</h3>
                <a
                  href={getMarketUrl(market)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("findOnMapOf", { name: t(`items.${market.id}`) })}
                  className="inline-flex min-h-12 shrink-0 items-center self-start press rounded-full bg-white px-6 font-semibold text-ink hover:bg-ink hover:text-white focus-visible:outline-white sm:self-auto"
                >
                  {t("findOnMap")}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
