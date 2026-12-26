/** Langues disponibles. Chacune a son fichier de textes dans messages/. */
export const locales = ["en", "fr", "yo", "ig", "ha"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Nom de chaque langue, écrit dans cette langue : chacun reconnaît la sienne. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  yo: "Yorùbá",
  ig: "Igbo",
  ha: "Hausa",
};
