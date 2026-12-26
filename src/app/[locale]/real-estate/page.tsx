import Image from "next/image";
import { useMessages, useTranslations } from "next-intl";
import { ContactSection } from "@/components/ContactSection";
import { MessageBuilder } from "@/components/MessageBuilder";
import { OrderSteps } from "@/components/OrderSteps";
import { Questions } from "@/components/Questions";
import { Todo } from "@/components/Todo";
import { ListingSection } from "./ListingSection";

/** Les deux choix du visiteur, dès le haut de la page. */
const choices = [
  { key: "rent", href: "#to-rent", photo: "/images/real-estate/apartments.webp", position: "" },
  { key: "buy", href: "#to-buy", photo: "/images/real-estate/house.webp", position: "object-[92%_50%]" },
] as const;

/** Ce que le visiteur veut savoir avant de se déplacer. */
const questions = ["water", "power", "road", "parking", "papers"] as const;

const visitSteps = ["choose", "message", "visit"] as const;

export default function RealEstateHomePage() {
  const t = useTranslations("realEstate");
  const commonQuestions = Object.values(useMessages().realEstate.questions.items);
  const { messageBuilder: builder } = useMessages();

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2 md:gap-14">
        <div className="enter order-2 md:order-1">
          <h1 className="max-w-[12ch] text-4xl font-bold leading-[1.05] tracking-tight text-balance text-brand-dark md:text-6xl lg:text-7xl">
            {t("hero.title")}
          </h1>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed md:text-xl">{t("hero.body")}</p>
        </div>
        <ul className="order-1 grid grid-cols-2 gap-4 md:order-2 md:gap-6">
          {choices.map(({ key, href, photo, position }) => (
            <li key={key}>
              <a href={href} className="group block text-center">
                <span className="u-shape photo-zoom relative block aspect-[3/5] overflow-clip border-x-6 border-b-6 border-brand bg-white max-md:aspect-[4/5] md:border-x-8 md:border-b-8">
                  <Image
                    src={photo}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 270px, 50vw"
                    className={`photo-reveal object-cover ${position}`}
                    priority
                  />
                </span>
                <span className="mt-4 inline-flex min-h-12 items-center press rounded-full bg-accent px-6 font-semibold text-white group-hover:bg-ink">
                  {t(`hero.choices.${key}`)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <ListingSection id="to-rent" offer="rent" className="mt-8" />
      <ListingSection id="to-buy" offer="sale" className="panel bg-brand-dark text-white" />

      <OrderSteps
        id="visit"
        title={t("visit.title")}
        steps={visitSteps.map((step) => ({ title: t(`visit.steps.${step}.title`), body: t(`visit.steps.${step}.body`) }))}
      />

      <MessageBuilder
        id="search"
        title={t("search.title")}
        body={t("search.body")}
        intro={t("search.intro")}
        fields={[
          { id: "offer", type: "one", label: t("search.offer.label"), options: [{ id: "rent", label: t("search.offer.rent") }, { id: "buy", label: t("search.offer.buy") }] },
          { id: "bedrooms", type: "one", label: t("search.bedrooms.label"), options: ["1", "2", "3", t("search.bedrooms.more")].map((label) => ({ id: label, label })) },
          { id: "area", type: "text", label: t("search.area.label"), placeholder: t("search.area.placeholder") },
          {
            id: "rentBudget",
            type: "money",
            label: t("search.rentBudget"),
            periods: [{ id: "year", label: t("search.perYear") }, { id: "month", label: t("search.perMonth") }],
            showIf: [{ field: "offer", is: ["rent"] }],
          },
          { id: "buyBudget", type: "money", label: t("search.buyBudget"), showIf: [{ field: "offer", is: ["buy"] }] },
          { id: "questions", type: "many", label: t("search.questions.label"), options: questions.map((key) => ({ id: key, label: t(`search.questions.${key}`) })) },
        ]}
        labels={builder.labels}
      />

      <section id="areas">
        <figure className="relative">
          <div className="panel relative mt-4 h-72 overflow-clip md:h-[28rem]">
            <Image src="/images/real-estate/ibadan.webp" alt={t("areas.photoAlt")} fill sizes="100vw" className="photo-drift object-cover" />
          </div>
          <figcaption className="absolute top-5 left-5 rounded-full bg-white px-5 py-2 md:top-8 md:left-8 font-medium">{t("areas.caption")}</figcaption>
        </figure>
        {/* Le texte remonte sur la photo pour lier les deux. */}
        <div className="relative mx-auto -mt-16 max-w-6xl px-4">
          <div className="max-w-xl rounded-card bg-white p-6 md:p-10">
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{t("areas.title")}</h2>
            <p className="mt-5 text-lg leading-relaxed">{t("areas.body")}</p>
            <p className="mt-6">
              <Todo>{t("areas.todo")}</Todo>
            </p>
          </div>
        </div>
      </section>

      <Questions title={t("questions.title")} items={commonQuestions} />

      <div className="mx-auto max-w-6xl px-4 pt-20">
        <ContactSection site="real-estate" />
      </div>

      <p className="mx-auto mt-16 max-w-6xl px-4 text-sm">{t("illustrationNote")}</p>
    </>
  );
}
