import Image from "next/image";
import { useMessages, useTranslations } from "next-intl";
import { ContactSection } from "@/components/ContactSection";
import { ExamplePhoto } from "@/components/ExamplePhoto";
import { MessageBuilder } from "@/components/MessageBuilder";
import { OrderSteps } from "@/components/OrderSteps";
import { Todo } from "@/components/Todo";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import type { MessageField } from "@/config/message-fields";
import { quoteQuestions, sizeUnits, type SizeUnitId } from "@/data/quote-questions";
import { BuildStages } from "./BuildStages";

/** Dans l'ordre d'un chantier. TODO: liste à confirmer par les propriétaires. */
const services = ["plans", "walls", "roof", "paint"] as const;

/** Étapes montrées par le curseur. */
const stages = ["walls", "roof", "plaster", "finished"] as const;

/** Exemples de mise en page. TODO: vrais chantiers, avec l'accord des clients. */
const projects = [
  { key: "brickHouse", photo: "/images/construction/brick-house.webp", layout: "md:col-span-2 md:row-span-2" },
  { key: "twoFloors", photo: "/images/construction/two-floors.webp", layout: "" },
  { key: "smallBuilding", photo: "/images/construction/small-building.webp", layout: "" },
  { key: "modernHouse", photo: "/images/construction/modern-house.webp", layout: "md:col-span-2" },
  { key: "upperFloor", photo: "/images/construction/upper-floor.webp", layout: "" },
] as const;

type AskTexts = Record<string, { label: string; short: string; options?: Record<string, string>; placeholder?: string }>;

/** Associe chaque question à ses textes. */
function getQuoteFields(texts: AskTexts, units: Record<SizeUnitId, string>): MessageField[] {
  return quoteQuestions.map((question) => {
    const { label, short, options = {}, placeholder = "" } = texts[question.id];
    const base = { id: question.id, showIf: question.showIf, label, short };
    switch (question.type) {
      case "text":
        return { ...base, type: question.type, placeholder };
      case "money":
        return { ...base, type: question.type };
      case "size":
        return { ...base, type: question.type, units: question.units.map((id) => ({ id, label: units[id], sides: sizeUnits[id] })) };
      default:
        return { ...base, type: question.type, options: question.options.map((id) => ({ id, label: options[id] })) };
    }
  });
}

const quoteSteps = ["describe", "talk", "price"] as const;

const sectionTitle = "text-3xl font-bold tracking-tight text-balance md:text-5xl";

export default function ConstructionHomePage() {
  const t = useTranslations("construction");
  const askTexts = useMessages().construction.ask.fields;
  const { messageBuilder: builder } = useMessages();
  const badge = useTranslations("examplePhoto")("label");

  return (
    <>
      <section className="rounded-b-[clamp(1.75rem,5vw,4rem)] bg-brand">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[1.1fr_1fr] md:gap-14">
          <div className="enter order-2 pb-14 md:order-1 md:self-center md:py-10">
            <h1 className="max-w-[12ch] text-4xl font-bold leading-[1.05] tracking-tight text-balance md:text-6xl lg:text-7xl">
              {t("hero.title")}
            </h1>
            <p className="mt-6 max-w-[40ch] text-lg leading-relaxed md:text-xl">{t("hero.body")}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#quote"
                className="inline-flex min-h-12 items-center press rounded-full bg-accent px-6 font-semibold text-white hover:bg-white hover:text-ink"
              >
                {t("hero.action")}
              </a>
              <WhatsAppButton message={t("hero.message")} />
            </div>
          </div>
          {/* La photo descend sous la bande jaune sur ordinateur. */}
          <div className="u-shape relative order-1 mx-auto aspect-[4/5] w-full max-w-64 overflow-clip border-x-8 border-b-8 border-ink bg-white md:order-2 md:-mb-20 md:max-w-md md:border-x-12 md:border-b-12">
            <Image
              src="/images/construction/building-site.webp"
              alt={t("hero.photoAlt")}
              fill
              sizes="(min-width: 768px) 448px, 256px"
              className="photo-reveal object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-4 pt-20 md:pt-32">
        <h2 className={sectionTitle}>{t("services.title")}</h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">{t("services.body")}</p>
        <p className="mt-5">
          <Todo>{t("services.todo")}</Todo>
        </p>
        <ul className="rise-list mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service} className="rounded-card bg-white p-2 pb-6">
              <div className="photo-zoom relative aspect-[4/3] overflow-clip rounded-photo">
                <Image
                  src={`/images/construction/${service}.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 265px, (min-width: 640px) 50vw, 100vw"
                  className="photo-drift object-cover"
                />
              </div>
              <h3 className="mt-5 px-3 text-xl font-bold">{t(`services.items.${service}.title`)}</h3>
              <p className="mt-2 max-w-[40ch] px-3 leading-relaxed">{t(`services.items.${service}.body`)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="stages" className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className={sectionTitle}>{t("stages.title")}</h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">{t("stages.body")}</p>
        <BuildStages
          label={t("stages.slider")}
          badge={badge}
          stages={stages.map((stage) => ({
            photo: `/images/construction/stage-${stage}.webp`,
            title: t(`stages.items.${stage}.title`),
            body: t(`stages.items.${stage}.body`),
            alt: t(`stages.items.${stage}.alt`),
          }))}
        />
      </section>

      <section id="projects" className="panel mt-20 bg-brand-dark text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <h2 className={sectionTitle}>{t("projects.title")}</h2>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">{t("projects.body")}</p>
          <ul className="rise-list mt-10 grid gap-5 md:grid-cols-3">
            {projects.map(({ key, photo, layout }) => (
              <li key={key} className={`flex flex-col ${layout}`}>
                <ExamplePhoto
                  src={photo}
                  alt={t(`projects.photoAlt.${key}`)}
                  sizes={layout ? "(min-width: 768px) 730px, 100vw" : "(min-width: 768px) 360px, 100vw"}
                  className="aspect-[4/3] md:aspect-auto md:min-h-72 md:grow"
                />
                <p className="mt-3">
                  <Todo>{t("projects.todo")}</Todo>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <OrderSteps
        id="quote"
        title={t("quote.title")}
        steps={quoteSteps.map((step) => ({ title: t(`quote.steps.${step}.title`), body: t(`quote.steps.${step}.body`) }))}
      />

      <MessageBuilder
        id="ask"
        title={t("ask.title")}
        body={t("ask.body")}
        intro={t("ask.intro")}
        fields={getQuoteFields(askTexts, builder.units)}
        labels={builder.labels}
      />

      <div className="panel relative mt-4 h-72 overflow-clip md:h-[26rem]">
        <Image src="/images/construction/sketch.webp" alt={t("ask.photoAlt")} fill sizes="100vw" className="photo-drift object-cover" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-16 px-4 pt-20 md:grid-cols-2">
        <ContactSection site="construction" />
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
