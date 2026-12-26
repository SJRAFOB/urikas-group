import Image from "next/image";
import { useTranslations } from "next-intl";
import { farmLocations, getMapUrl } from "@/data/farm-locations";

/** Les fermes, chacune avec sa photo et un lien vers la carte. */
export function FarmLocations() {
  const t = useTranslations("farm.locations");

  return (
    <div className="mt-20">
      <h3 className="text-2xl font-bold tracking-tight md:text-4xl">{t("title")}</h3>
      <ul className="rise-list mt-8 grid gap-6 md:grid-cols-2">
        {farmLocations.map((location) => (
          <li key={location.id} className="overflow-clip rounded-card bg-brand-dark text-white">
            <div className="u-shape-wide photo-zoom relative h-60 overflow-clip md:h-72">
              <Image
                src={location.photo}
                alt={t(`items.${location.id}.photoAlt`)}
                fill
                sizes="(min-width: 768px) 560px, 100vw"
                className="photo-drift object-cover"
              />
            </div>
            <div className="p-6 md:p-8">
              <h4 className="text-xl font-bold md:text-2xl">{t(`items.${location.id}.name`)}</h4>
              <p className="mt-2 max-w-[44ch] leading-relaxed">{t(`items.${location.id}.body`)}</p>
              <a
                href={getMapUrl(location)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("openMapOf", { name: t(`items.${location.id}.name`) })}
                className="mt-6 inline-flex min-h-12 items-center press rounded-full bg-white px-6 font-semibold text-ink hover:bg-ink hover:text-white focus-visible:outline-white"
              >
                {t("openMap")}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
