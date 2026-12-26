import Link from "next/link";
import { useTranslations } from "next-intl";

/** Page 404, affichée dans l'en-tête et le pied de page du site visité. */
export default function NotFoundPage() {
  const t = useTranslations("notFound");

  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <h1 className="text-4xl font-bold tracking-tight text-brand-dark md:text-6xl">{t("title")}</h1>
      <p className="mt-4 text-lg">{t("body")}</p>
      <Link href="/" className="mt-8 inline-block font-semibold underline underline-offset-4">
        {t("action")}
      </Link>
    </section>
  );
}
