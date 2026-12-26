import Image from "next/image";
import { useMessages, useTranslations } from "next-intl";
import { ContactSection } from "@/components/ContactSection";
import { OrderSteps } from "@/components/OrderSteps";
import { PhotoBand } from "@/components/PhotoBand";
import { Questions } from "@/components/Questions";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { FarmLocations } from "./FarmLocations";
import { Markets } from "./Markets";
import { Poultry } from "./Poultry";
import { ProductList } from "./ProductList";

const orderSteps = ["choose", "message", "receive"] as const;

const farmPhotos = [
  { key: "rows", src: "/images/farm/sunrise-rows.webp", layout: "md:col-span-2" },
  { key: "plantains", src: "/images/farm/plantain-grove.webp", layout: "" },
  { key: "water", src: "/images/farm/water-tanks.webp", layout: "" },
  { key: "irrigation", src: "/images/farm/irrigation-pipe.webp", layout: "md:col-span-2" },
] as const;

const sectionTitle = "text-3xl font-bold tracking-tight text-balance md:text-5xl";

export default function FarmHomePage() {
  const t = useTranslations("farm");
  const commonQuestions = Object.values(useMessages().farm.questions.items);

  return (
    <>
      <section className="u-shape-wide relative flex min-h-[34rem] items-center overflow-clip bg-brand-dark text-white md:min-h-[42rem]">
        <Image
          src="/images/farm/pepper-field-sunset.webp"
          alt={t("hero.photoAlt")}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        {/* Voile vert de la ferme : texte lisible à gauche, photo visible à droite. */}
        <div aria-hidden className="absolute inset-0 bg-[#0C3219]/70 md:bg-transparent md:bg-linear-to-r md:from-[#0C3219]/95 md:via-[#0C3219]/65 md:to-transparent" />
        <div className="enter relative mx-auto w-full max-w-6xl px-4 pt-12 pb-24">
          <h1 className="max-w-[16ch] text-4xl font-bold leading-[1.05] tracking-tight text-balance md:text-6xl lg:text-7xl">
            {t("hero.title")}
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed md:text-xl">{t("hero.body")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="inline-flex min-h-12 items-center press rounded-full bg-accent px-6 font-semibold hover:bg-white hover:text-ink"
            >
              {t("hero.shop")}
            </a>
            <WhatsAppButton message={t("hero.message")} />
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className={sectionTitle}>{t("products.title")}</h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">{t("products.body")}</p>
        <ProductList />
        <p className="mt-6 text-sm">{t("products.illustrationNote")}</p>
      </section>

      <Poultry />

      <OrderSteps
        title={t("howToOrder.title")}
        steps={orderSteps.map((step) => ({
          title: t(`howToOrder.steps.${step}.title`),
          body: t(`howToOrder.steps.${step}.body`),
        }))}
      />

      <PhotoBand
        id="restaurants"
        title={t("restaurants.title")}
        body={t("restaurants.body")}
        message={t("restaurants.message")}
        photo={{ src: "/images/farm/field-rows-day.webp", alt: t("restaurants.photoAlt") }}
      />

      <section id="our-farm">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h2 className={`${sectionTitle} text-brand-dark`}>{t("ourFarm.title")}</h2>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">{t("ourFarm.body")}</p>
          <ul className="rise-list mt-10 grid gap-x-6 gap-y-10 md:grid-cols-3">
            {farmPhotos.map(({ key, src, layout }) => (
              <li key={key} className={layout}>
                <div className="photo-zoom relative h-72 overflow-clip rounded-card md:h-96">
                  <Image
                    src={src}
                    alt={t(`ourFarm.photos.${key}.alt`)}
                    fill
                    sizes={layout ? "(min-width: 768px) 760px, 100vw" : "(min-width: 768px) 370px, 100vw"}
                    className="photo-drift object-cover"
                  />
                </div>
                <p className="mt-3 font-medium">{t(`ourFarm.photos.${key}.caption`)}</p>
              </li>
            ))}
          </ul>
          <FarmLocations />
        </div>
      </section>

      <Markets />

      <Questions title={t("questions.title")} items={commonQuestions} />

      <div className="mx-auto max-w-6xl px-4 pt-20">
        <ContactSection site="farm" />
      </div>
    </>
  );
}
