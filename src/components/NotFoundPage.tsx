import Link from "next/link";
import { useTranslations } from "next-intl";

/** Page 404, affichée dans l'en-tête et le pied de page du site visité. */
export default function NotFoundPage() {
  const t = useTranslations("notFound");

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-[1.2fr_1fr] md:gap-16">
      <div className="enter order-2 md:order-1">
        <h1 className="max-w-[14ch] text-4xl font-bold leading-[1.05] tracking-tight text-balance text-brand-dark md:text-6xl">{t("title")}</h1>
        <p className="mt-6 max-w-[40ch] text-lg leading-relaxed">{t("body")}</p>
        <Link href="/" className="mt-8 inline-flex min-h-12 items-center press rounded-full bg-accent px-6 font-semibold text-white hover:bg-ink">
          {t("action")}
        </Link>
      </div>
      {/* Le U du logo, avec le numéro de l'erreur. */}
      <p
        aria-hidden
        className="u-shape photo-reveal order-1 mx-auto grid aspect-[4/5] w-full max-w-48 place-items-center bg-brand-dark text-6xl font-bold text-white md:order-2 md:max-w-xs md:text-8xl"
      >
        404
      </p>
    </section>
  );
}
