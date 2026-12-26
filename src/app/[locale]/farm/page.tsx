import Image from "next/image";
import { useTranslations } from "next-intl";
import { ContactSection } from "@/components/ContactSection";
import { Todo } from "@/components/Todo";
import { WhatsAppButton } from "@/components/WhatsAppButton";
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
  const todo = useTranslations("todo");

  return (
    <>
      <section className="u-shape-wide relative flex min-h-[34rem] items-center overflow-hidden bg-brand-dark text-white md:min-h-[42rem]">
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
        <div className="relative mx-auto w-full max-w-6xl px-4 pt-12 pb-24">
          <h1 className="max-w-[16ch] text-4xl font-bold leading-[1.05] tracking-tight text-balance md:text-6xl lg:text-7xl">
            {t("hero.title")}
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed md:text-xl">{t("hero.body")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="inline-flex min-h-12 items-center rounded-md bg-accent px-6 font-semibold hover:bg-white hover:text-ink"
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

      <section id="how-to-order" className="mx-auto max-w-6xl px-4 py-20">
        <h2 className={sectionTitle}>{t("howToOrder.title")}</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3">
          {orderSteps.map((step, index) => (
            <li key={step}>
              <span aria-hidden className="u-shape flex h-16 w-14 items-center justify-center bg-accent pb-1 text-2xl font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-5 text-xl font-bold">{t(`howToOrder.steps.${step}.title`)}</h3>
              <p className="mt-2 max-w-[40ch] leading-relaxed">{t(`howToOrder.steps.${step}.body`)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="restaurants" className="bg-brand-dark text-white">
        <div className="grid lg:grid-cols-2">
          <div className="px-4 py-16 lg:ml-auto lg:w-full lg:max-w-[36rem] lg:py-24 lg:pr-14">
            <h2 className={sectionTitle}>{t("restaurants.title")}</h2>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed">{t("restaurants.body")}</p>
            <div className="mt-8">
              <WhatsAppButton message={t("restaurants.message")} />
            </div>
          </div>
          <div className="relative min-h-72">
            <Image
              src="/images/farm/field-rows-day.webp"
              alt={t("restaurants.photoAlt")}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section id="our-farm" className="bg-[#E4F0D6]">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h2 className={`${sectionTitle} text-brand-dark`}>{t("ourFarm.title")}</h2>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">{t("ourFarm.body")}</p>
          <ul className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-3">
            {farmPhotos.map(({ key, src, layout }) => (
              <li key={key} className={layout}>
                <div className="relative h-72 overflow-hidden md:h-96">
                  <Image
                    src={src}
                    alt={t(`ourFarm.photos.${key}.alt`)}
                    fill
                    sizes={layout ? "(min-width: 768px) 760px, 100vw" : "(min-width: 768px) 370px, 100vw"}
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 font-medium">{t(`ourFarm.photos.${key}.caption`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-16 px-4 pt-20 md:grid-cols-2">
        <ContactSection site="farm" />

        <section id="market">
          <h2 className={sectionTitle}>{t("market.title")}</h2>
          <p className="mt-5 text-lg leading-relaxed">{t("market.body")}</p>
          <p className="mt-6 flex flex-col items-start gap-3">
            <Todo>{todo("marketDays")}</Todo>
            <Todo>{todo("marketPlace")}</Todo>
          </p>
        </section>
      </div>
    </>
  );
}
