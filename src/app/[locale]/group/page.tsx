import Image from "next/image";
import { useTranslations } from "next-intl";
import { ContactSection } from "@/components/ContactSection";
import { PhotoStrip } from "@/components/PhotoStrip";
import { Todo } from "@/components/Todo";
import { getSiteUrl } from "@/config/routing";
import { businessIds, sites, type BusinessId } from "@/config/sites";

const photos: Record<BusinessId, string> = {
  farm: "/images/farm/plantain-grove.webp",
  "ice-haven": "/images/ice-haven/ice-block.webp",
  "real-estate": "/images/real-estate/house.webp",
  construction: "/images/construction/building-site.webp",
};

/** Besoin du visiteur, et partie du site qui y répond. */
const needs = [
  { site: "farm", section: "products" },
  { site: "ice-haven", section: "delivery" },
  { site: "real-estate", section: "to-rent" },
  { site: "construction", section: "quote" },
] as const satisfies { site: BusinessId; section: string }[];

/** Vraies photos, prises dans les fermes du groupe. */
const farmPhotos = [
  { key: "rows", src: "/images/farm/field-rows-day.webp" },
  { key: "chickens", src: "/images/poultry/chickens.webp" },
  { key: "sunset", src: "/images/farm/pepper-field-sunset.webp" },
  { key: "tanks", src: "/images/farm/water-tanks.webp" },
  { key: "turkeys", src: "/images/poultry/turkeys.webp" },
  { key: "pipe", src: "/images/farm/irrigation-pipe.webp" },
  { key: "ducks", src: "/images/poultry/ducks.webp" },
  { key: "secondFarm", src: "/images/farm/second-farm.webp" },
] as const;

const questions = ["order", "markets", "visit", "price", "where"] as const;

const sectionTitle = "text-3xl font-bold tracking-tight text-balance md:text-5xl";

/** Accueil du groupe : les quatre bandes du logo deviennent les quatre sociétés. */
export default function GroupHomePage() {
  const t = useTranslations();

  return (
    <>
      <section className="enter mx-auto max-w-6xl px-4 pt-14 pb-12 md:pt-20 md:pb-16">
        <h1 className="text-5xl font-bold leading-none tracking-tight md:text-7xl">{t("sites.group.name")}</h1>
        <p className="mt-6 max-w-[44ch] text-lg leading-relaxed md:text-xl">{t("sites.group.summary")}</p>
      </section>

      <section aria-label={t("group.businesses")}>
        <ul className="enter grid gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {businessIds.map((id, index) => (
            <li key={id} className="lift rounded-card" style={{ background: sites[id].tile, color: sites[id].onTile }}>
              <a
                href={getSiteUrl(id)}
                className="group flex h-full flex-col rounded-card px-5 pt-5 pb-9 outline-offset-[-8px] focus-visible:outline-current"
              >
                <div className="u-arch photo-zoom relative mx-auto aspect-[4/5] w-full max-w-72 overflow-clip">
                  <Image
                    src={photos[id]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 290px, 288px"
                    className="photo-reveal object-cover"
                    style={{ animationDelay: `${index * 140}ms` }}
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

      <section id="needs" className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className={sectionTitle}>{t("group.needs.title")}</h2>
        <ul className="rise-list mt-10 grid gap-3">
          {needs.map(({ site, section }) => (
            <li key={site}>
              <a
                href={new URL(`#${section}`, getSiteUrl(site)).href}
                className="group grid grid-cols-[3rem_1fr] items-center lift gap-x-5 rounded-card bg-white p-4 md:grid-cols-[3.5rem_1fr_auto] md:p-5"
              >
                <Image src={`/logos/${sites[site].logo}/icone-1024.png`} alt="" width={56} height={56} className="max-md:row-span-2" />
                <span className="text-xl font-bold underline-offset-4 group-hover:underline md:text-2xl">
                  {t(`group.needs.items.${site}`)}
                </span>
                <span className="font-medium">{t(`sites.${site}.name`)}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="photos" className="pt-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className={sectionTitle}>{t("group.photos.title")}</h2>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">{t("group.photos.body")}</p>
        </div>
        <PhotoStrip
          photos={farmPhotos.map(({ key, src }) => ({
            src,
            alt: t(`group.photos.items.${key}.alt`),
            caption: t(`group.photos.items.${key}.caption`),
          }))}
          labels={{ list: t("group.photos.title"), previous: t("group.photos.previous"), next: t("group.photos.next") }}
        />
      </section>

      <section id="about" className="panel mt-20 bg-ink text-white">
        <div className="grid lg:grid-cols-2">
          <div className="photo-zoom panel relative m-3 min-h-72 overflow-clip md:m-4 lg:order-2">
            <Image
              src="/images/farm/sunrise-rows.webp"
              alt={t("group.about.photoAlt")}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="photo-drift object-cover"
            />
          </div>
          <div className="px-4 py-16 lg:ml-auto lg:w-full lg:max-w-[36rem] lg:py-24 lg:pr-14">
            <h2 className={sectionTitle}>{t("group.about.title")}</h2>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed">{t("group.about.body")}</p>
            <p className="mt-4 max-w-[48ch] text-lg leading-relaxed">{t("group.about.contact")}</p>
            <p className="mt-6">
              <Todo>{t("group.about.todo")}</Todo>
            </p>
          </div>
        </div>
      </section>

      <section id="questions" className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className={sectionTitle}>{t("group.questions.title")}</h2>
        <div className="rise-list mt-10 grid gap-3">
          {questions.map((key) => (
            <details key={key} name="group-questions" className="group rounded-card bg-white">
              <summary className="flex min-h-16 cursor-pointer list-none items-center rounded-card justify-between gap-4 px-5 py-4 text-xl font-bold [&::-webkit-details-marker]:hidden">
                {t(`group.questions.items.${key}.question`)}
                {/* Le « + » tourne et devient une croix quand la réponse est ouverte. */}
                <span aria-hidden className="text-3xl leading-none transition-transform group-open:rotate-45 motion-reduce:transition-none">
                  +
                </span>
              </summary>
              <p className="max-w-[64ch] px-5 pb-6 text-lg leading-relaxed">{t(`group.questions.items.${key}.answer`)}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pt-20">
        <ContactSection site="group" />
      </div>
    </>
  );
}
