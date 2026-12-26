import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { defaultLocale, locales } from "@/i18n/locales";
import { businessIds } from "./sites";

type Texts = { [key: string]: string | Texts };

const load = (locale: string): Texts => JSON.parse(readFileSync(`messages/${locale}.json`, "utf8"));

/** Met tous les textes à plat : { "farm.nav.products": "Products" }. */
function flatten(texts: Texts, path = ""): Record<string, string> {
  return Object.fromEntries(
    Object.entries(texts).flatMap(([key, value]) =>
      typeof value === "string" ? [[path + key, value]] : Object.entries(flatten(value, `${path}${key}.`)),
    ),
  );
}

/** Parties qui doivent rester identiques : {site}, <link>, et les informations à compléter. */
const fixedParts = (text: string) => [text.match(/\{\w+\}|<\/?\w+>/g)?.sort() ?? [], text.startsWith("TODO")];

const english = flatten(load(defaultLocale));

describe.each(locales.filter((locale) => locale !== defaultLocale))("textes en %s", (locale) => {
  const texts = flatten(load(locale));

  it("a exactement les mêmes textes que l'anglais", () => {
    expect(Object.keys(texts)).toEqual(Object.keys(english));
  });

  it("garde les parties variables et les informations à compléter", () => {
    for (const [key, text] of Object.entries(texts)) {
      expect(text.trim(), key).not.toBe("");
      expect(fixedParts(text), key).toEqual(fixedParts(english[key]));
    }
  });

  it("garde la signature et une description de bonne longueur pour Google", () => {
    expect(texts["footer.credit"]).toContain("<link>SJRAFOB</link>");
    for (const id of ["group", ...businessIds]) {
      expect(texts[`sites.${id}.description`].length).toBeGreaterThanOrEqual(90);
      expect(texts[`sites.${id}.description`].length).toBeLessThanOrEqual(160);
    }
  });
});
