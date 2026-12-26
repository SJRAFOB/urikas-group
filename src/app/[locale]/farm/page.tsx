import Image from "next/image";
import { useTranslations } from "next-intl";
import { Todo } from "@/components/Todo";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ProductList } from "./ProductList";

const farmPhotos = [
  { key: "plantains", src: "/images/farm/plantain-grove.webp" },
  { key: "irrigation", src: "/images/farm/irrigation-pipe.webp" },
  { key: "water", src: "/images/farm/water-tanks.webp" },
] as const;

const sectionTitle = "text-3xl font-bold tracking-tight text-balance md:text-5xl";

export default function FarmHomePage() {
  const t = useTranslations("farm");
  const todo = useTranslations("todo");

  return (
    <>
      <section className="u-shape-wide relative flex min-h-[34rem] items-center overflow-hidden bg-ink text-white md:min-h-[40rem]">
        <Image
          src="/images/farm/pepper-field-sunset.webp"
          alt={t("hero.photoAlt")}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        {/* Voile sombre : garde le texte lisible sur la photo. */}
        <div aria-hidden className="absolute inset-0 bg-black/45" />
        <div className="relative mx-auto w-full max-w-6xl px-4 pt-12 pb-24">
          <h1 className="max-w-[16ch] text-4xl font-bold leading-[1.05] tracking-tight text-balance md:text-7xl">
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
        <ProductList />
        <p className="mt-10 text-sm">{t("products.illustrationNote")}</p>
      </section>

      <section id="restaurants" className="mt-20 bg-brand-dark text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2 md:gap-16 md:py-20">
          <h2 className={sectionTitle}>{t("restaurants.title")}</h2>
          <div>
            <p className="max-w-[52ch] text-lg leading-relaxed">{t("restaurants.body")}</p>
            <div className="mt-8">
              <WhatsAppButton message={t("restaurants.message")} />
            </div>
          </div>
        </div>
      </section>

      <section id="our-farm" className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className={sectionTitle}>{t("ourFarm.title")}</h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">{t("ourFarm.body")}</p>
        <ul className="mt-10 grid gap-8 md:grid-cols-[1fr_1.6fr_1fr] md:gap-6">
          {farmPhotos.map(({ key, src }) => (
            <li key={key}>
              <div className="relative h-72 overflow-hidden md:h-96">
                <Image
                  src={src}
                  alt={t(`ourFarm.${key}Alt`)}
                  fill
                  sizes="(min-width: 768px) 500px, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 font-medium">{t(`ourFarm.${key}`)}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mx-auto grid max-w-6xl gap-16 px-4 pt-20 md:grid-cols-2">
        <section id="market">
          <h2 className={sectionTitle}>{t("market.title")}</h2>
          <p className="mt-5 text-lg">{t("market.body")}</p>
          <p className="mt-6 flex flex-col items-start gap-3">
            <Todo>{todo("marketDays")}</Todo>
            <Todo>{todo("marketPlace")}</Todo>
          </p>
        </section>

        <section id="contact">
          <h2 className={sectionTitle}>{t("contact.title")}</h2>
          <p className="mt-5 text-lg">{t("contact.body")}</p>
          <div className="mt-6">
            <WhatsAppButton message={t("hero.message")} />
          </div>
        </section>
      </div>
    </>
  );
}
