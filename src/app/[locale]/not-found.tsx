import Link from "next/link";
import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <main className="mx-auto max-w-6xl px-4 py-24">
      <h1 className="text-4xl font-bold tracking-tight">{t("title")}</h1>
      <p className="mt-4 text-lg">{t("body")}</p>
      <Link href="/" className="mt-8 inline-block font-semibold underline underline-offset-4">
        {t("action")}
      </Link>
    </main>
  );
}
