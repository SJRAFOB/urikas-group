/** Langues disponibles. Le français s'ajoutera ici à l'étape 8. */
export const locales = ["en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";
