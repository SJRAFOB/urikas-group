import Image from "next/image";
import { useTranslations } from "next-intl";
import { ContactSection } from "@/components/ContactSection";
import { getSiteUrl } from "@/config/routing";
import { businessIds, sites, type BusinessId } from "@/config/sites";

const photos: Record<BusinessId, string> = {
  farm: "/images/farm/plantain-grove.webp",
  "ice-haven": "/images/ice-haven/ice-block.webp",
  "real-estate": "/images/real-estate/house.webp",
  construction: "/images/construction/building-site.webp",
};

/** Accueil du groupe : les quatre bandes du logo deviennent les quatre sociétés. */
export default function GroupHomePage() {
  const t = useTranslations();

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-12 md:pt-20 md:pb-16">
        <h1 className="text-5xl font-bold leading-none tracking-tight md:text-7xl">{t("sites.group.name")}</h1>
        <p className="mt-6 max-w-[44ch] text-lg leading-relaxed md:text-xl">{t("sites.group.summary")}</p>
      </section>

      <section aria-label={t("group.businesses")}>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
          {businessIds.map((id) => (
            <li key={id} style={{ background: sites[id].tile, color: sites[id].onTile }}>
              <a
                href={getSiteUrl(id)}
                className="group flex h-full flex-col px-6 pb-10 outline-offset-[-8px] focus-visible:outline-current"
              >
                <div className="u-shape relative mx-auto aspect-[4/5] w-full max-w-72 overflow-hidden">
                  <Image
                    src={photos[id]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 290px, 288px"
                    className="object-cover"
                    priority={id === "farm"}
                  />
                </div>
                <h2 className="mt-7 text-2xl font-bold leading-tight underline-offset-4 group-hover:underline">
                  {t(`sites.${id}.name`)}
                </h2>
                <p className="mt-2 text-lg font-medium leading-snug">{t(`sites.${id}.summary`)}</p>
              </a>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-5 max-w-6xl px-4 text-sm">{t("group.illustrationNote")}</p>
      </section>

      <div className="mx-auto max-w-6xl px-4 pt-20">
        <ContactSection site="group" />
      </div>
    </>
  );
}
