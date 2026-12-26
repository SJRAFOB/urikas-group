import Image from "next/image";
import { useTranslations } from "next-intl";
import { ContactSection } from "@/components/ContactSection";
import { OrderSteps } from "@/components/OrderSteps";
import { PhotoBand } from "@/components/PhotoBand";
import { Todo } from "@/components/Todo";
import { ListingSection } from "./ListingSection";

/** Les deux choix du visiteur, dès le haut de la page. */
const choices = [
  { key: "rent", href: "#to-rent", photo: "/images/real-estate/apartments.webp", position: "" },
  { key: "buy", href: "#to-buy", photo: "/images/real-estate/house.webp", position: "object-[92%_50%]" },
] as const;

const visitSteps = ["choose", "message", "visit"] as const;

export default function RealEstateHomePage() {
  const t = useTranslations("realEstate");

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2 md:gap-14">
        <div className="order-2 md:order-1">
          <h1 className="max-w-[12ch] text-4xl font-bold leading-[1.05] tracking-tight text-balance text-brand-dark md:text-6xl lg:text-7xl">
            {t("hero.title")}
          </h1>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed md:text-xl">{t("hero.body")}</p>
        </div>
        <ul className="order-1 grid grid-cols-2 gap-4 md:order-2 md:gap-6">
          {choices.map(({ key, href, photo, position }) => (
            <li key={key}>
              <a href={href} className="group block text-center">
                <span className="u-shape relative block aspect-[3/5] overflow-hidden border-x-6 border-b-6 border-brand bg-white max-md:aspect-[4/5] md:border-x-8 md:border-b-8">
                  <Image
                    src={photo}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 270px, 50vw"
                    className={`object-cover ${position}`}
                    priority
                  />
                </span>
                <span className="mt-4 inline-flex min-h-12 items-center rounded-md bg-accent px-6 font-semibold text-white group-hover:bg-ink">
                  {t(`hero.choices.${key}`)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <ListingSection id="to-rent" offer="rent" className="mt-8" />
      <ListingSection id="to-buy" offer="sale" className="bg-brand-dark text-white" />

      <OrderSteps
        id="visit"
        title={t("visit.title")}
        steps={visitSteps.map((step) => ({ title: t(`visit.steps.${step}.title`), body: t(`visit.steps.${step}.body`) }))}
      />

      <PhotoBand
        id="search"
        title={t("search.title")}
        body={t("search.body")}
        message={t("search.message")}
        photo={{ src: "/images/real-estate/empty-room.webp", alt: t("search.photoAlt") }}
      />

      <div className="mx-auto grid max-w-6xl gap-16 px-4 pt-20 md:grid-cols-2">
        <ContactSection site="real-estate" />
        <section>
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{t("areas.title")}</h2>
          <p className="mt-5 text-lg leading-relaxed">{t("areas.body")}</p>
          <p className="mt-6">
            <Todo>{t("areas.todo")}</Todo>
          </p>
        </section>
      </div>

      <p className="mx-auto mt-16 max-w-6xl px-4 text-sm">{t("illustrationNote")}</p>
    </>
  );
}
