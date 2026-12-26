import Image from "next/image";
import { useMessages, useTranslations } from "next-intl";
import { ContactSection } from "@/components/ContactSection";
import { MessageBuilder } from "@/components/MessageBuilder";
import { OrderSteps } from "@/components/OrderSteps";
import { PhotoBand } from "@/components/PhotoBand";
import { Questions } from "@/components/Questions";
import { Todo } from "@/components/Todo";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { iceQuestions } from "@/data/ice-questions";
import { getFields } from "@/data/questions";

const orderSteps = ["amount", "time", "message"] as const;

/** Informations à demander aux propriétaires. */
const blockFacts = ["size", "price", "availability"] as const;

/** Les deux moments de livraison, du plus clair au plus foncé. */
const deliverySlots = [
  { key: "morning", colors: "bg-[#FFE79A] text-ink" },
  { key: "afternoon", colors: "bg-brand-dark text-white" },
] as const;

const sectionTitle = "text-3xl font-bold tracking-tight text-balance md:text-5xl";

export default function IceHavenHomePage() {
  const t = useTranslations("iceHaven");
  const askTexts = useMessages().iceHaven.ask.fields;
  const { messageBuilder: builder } = useMessages();
  const commonQuestions = Object.values(useMessages().iceHaven.questions.items);

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div className="enter order-2 md:order-1">
          <h1 className="max-w-[14ch] text-4xl font-bold leading-[1.05] tracking-tight text-balance text-brand-dark md:text-6xl lg:text-7xl">
            {t("hero.title")}
          </h1>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed md:text-xl">{t("hero.body")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#delivery"
              className="inline-flex min-h-12 items-center press rounded-full bg-accent px-6 font-semibold text-white hover:bg-ink"
            >
              {t("hero.action")}
            </a>
            <WhatsAppButton message={t("hero.message")} />
          </div>
        </div>
        <div className="u-shape relative order-1 mx-auto aspect-[4/5] w-full max-w-64 overflow-clip border-x-8 border-b-8 border-brand bg-white md:order-2 md:max-w-md md:border-x-12 md:border-b-12">
          <Image
            src="/images/ice-haven/ice-block.webp"
            alt={t("hero.photoAlt")}
            fill
            sizes="(min-width: 768px) 448px, 256px"
            className="photo-reveal object-cover"
            priority
          />
        </div>
      </section>

      <section id="ice-blocks" className="panel mt-20 bg-brand">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:gap-16 md:py-20">
          <div>
            <h2 className={sectionTitle}>{t("blocks.title")}</h2>
            <p className="mt-5 max-w-[44ch] text-lg leading-relaxed">{t("blocks.body")}</p>
          </div>
          <dl className="self-center">
            {blockFacts.map((fact) => (
              <div
                key={fact}
                className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b-2 border-ink py-4 first:border-t-2"
              >
                <dt className="text-xl font-bold">{t(`blocks.facts.${fact}.label`)}</dt>
                <dd>
                  <Todo>{t(`blocks.facts.${fact}.todo`)}</Todo>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="delivery" className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className={sectionTitle}>{t("delivery.title")}</h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">{t("delivery.body")}</p>
        <ul className="rise-list mt-10 grid gap-4 md:grid-cols-2">
          {deliverySlots.map(({ key, colors }) => (
            <li key={key} className={`flex flex-col items-start rounded-card p-6 md:p-10 ${colors}`}>
              <h3 className="text-2xl font-bold md:text-4xl">{t(`delivery.slots.${key}.title`)}</h3>
              <p className="mt-4 mb-10">
                <Todo>{t(`delivery.slots.${key}.hours`)}</Todo>
              </p>
              <div className="mt-auto">
                <WhatsAppButton message={t(`delivery.slots.${key}.message`)} label={t(`delivery.slots.${key}.action`)} />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex flex-wrap items-center gap-3 text-lg">
          {t("delivery.areas")} <Todo>{t("delivery.areasTodo")}</Todo>
        </p>
      </section>

      <OrderSteps
        title={t("howToOrder.title")}
        steps={orderSteps.map((step) => ({
          title: t(`howToOrder.steps.${step}.title`),
          body: t(`howToOrder.steps.${step}.body`),
        }))}
      />

      <MessageBuilder
        id="ask"
        title={t("ask.title")}
        body={t("ask.body")}
        intro={t("ask.intro")}
        fields={getFields(iceQuestions, askTexts, builder.units)}
        labels={builder.labels}
      />

      <PhotoBand
        id="businesses"
        title={t("businesses.title")}
        body={t("businesses.body")}
        message={t("businesses.message")}
        photo={{ src: "/images/ice-haven/bottles-on-ice.webp", alt: t("businesses.photoAlt") }}
      />

      <Questions title={t("questions.title")} items={commonQuestions} />

      <div className="mx-auto grid max-w-6xl gap-16 px-4 pt-20 md:grid-cols-2">
        <ContactSection site="ice-haven" />
        <section>
          <h2 className={sectionTitle}>{t("place.title")}</h2>
          <p className="mt-5 text-lg leading-relaxed">{t("place.body")}</p>
          <p className="mt-6">
            <Todo>{t("place.todo")}</Todo>
          </p>
        </section>
      </div>

      <p className="mx-auto mt-16 max-w-6xl px-4 text-sm">{t("illustrationNote")}</p>
    </>
  );
}
