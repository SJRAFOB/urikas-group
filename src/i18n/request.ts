import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";
import { locales } from "./locales";

/** Charge les textes de la langue présente dans l'adresse interne (/en/...). */
export default getRequestConfig(async () => {
  const locale = await rootParams.locale();
  if (!hasLocale(locales, locale)) notFound();

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
