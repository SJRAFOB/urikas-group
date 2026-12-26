import type { locales } from "@/i18n/locales";
import type messages from "../messages/en.json";

// Une clé de texte mal écrite devient une erreur TypeScript.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof locales)[number];
    Messages: typeof messages;
  }
}
