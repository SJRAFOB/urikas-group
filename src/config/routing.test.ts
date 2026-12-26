import { describe, expect, it } from "vitest";
import { locales } from "@/i18n/locales";
import { getAssetPath, getHomePath, getInternalPath, getSiteFromHost, getSiteUrl } from "./routing";

describe("getSiteFromHost", () => {
  it.each([
    ["localhost:3000", "group"],
    ["farm.localhost:3000", "farm"],
    ["icehaven.localhost:3000", "ice-haven"],
    ["realestate.localhost:3000", "real-estate"],
    ["construction.example.com", "construction"],
    ["admin.example.com", "admin"],
  ])("%s affiche le site %s", (host, site) => {
    expect(getSiteFromHost(host)).toBe(site);
  });

  it("ignore les majuscules et le préfixe www", () => {
    expect(getSiteFromHost("FARM.Example.com")).toBe("farm");
    expect(getSiteFromHost("www.farm.example.com")).toBe("farm");
    expect(getSiteFromHost("www.example.com")).toBe("group");
  });

  it("affiche le groupe pour un hôte inconnu ou absent", () => {
    expect(getSiteFromHost("inconnu.example.com")).toBe("group");
    expect(getSiteFromHost("constructor.example.com")).toBe("group");
    expect(getSiteFromHost(null)).toBe("group");
  });
});

describe("getInternalPath", () => {
  it("ajoute la langue et le site au chemin", () => {
    expect(getInternalPath("farm.localhost:3000", "/")).toBe("/en/farm");
    expect(getInternalPath("farm.localhost:3000", "/products")).toBe("/en/farm/products");
  });

  it("ne laisse pas atteindre un autre site par son chemin interne", () => {
    expect(getInternalPath("farm.localhost:3000", "/en/admin")).toBe("/en/farm/en/admin");
  });
});

describe("getSiteUrl", () => {
  it("utilise http en local et https ailleurs", () => {
    expect(getSiteUrl("farm", "en", "localhost:3000")).toBe("http://farm.localhost:3000");
    expect(getSiteUrl("ice-haven", "en", "example.com")).toBe("https://icehaven.example.com");
    expect(getSiteUrl("group", "en", "example.com")).toBe("https://example.com");
  });
});

describe("langues", () => {
  it("met la langue dans l'adresse, sauf l'anglais", () => {
    expect(getSiteUrl("farm", "yo", "example.com")).toBe("https://farm.example.com/yo");
    expect(getHomePath("farm", "yo", "")).toBe("/yo");
    expect(getSiteUrl("farm", "yo", "exemple.github.io", "/demo")).toBe("https://exemple.github.io/demo/yo/farm/");
    expect(getHomePath("group", "fr", "/demo")).toBe("/demo/fr/");
  });

  it.each(locales)("%s : le lien mène à la page dans cette langue", (locale) => {
    const url = new URL(getSiteUrl("ice-haven", locale, "example.com"));
    expect(getInternalPath(url.host, url.pathname)).toBe(`/${locale}/ice-haven`);
  });
});

describe("démonstration GitHub Pages", () => {
  it("range chaque société dans son dossier", () => {
    expect(getSiteUrl("farm", "en", "exemple.github.io", "/demo")).toBe("https://exemple.github.io/demo/farm/");
    expect(getSiteUrl("group", "en", "exemple.github.io", "/demo")).toBe("https://exemple.github.io/demo/");
    expect(getHomePath("ice-haven", "en", "/demo")).toBe("/demo/icehaven/");
    expect(getAssetPath("/share/farm.jpg", "/demo")).toBe("/demo/share/farm.jpg");
  });

  it("ne change rien sur le vrai site", () => {
    expect(getHomePath("farm", "en", "")).toBe("/");
    expect(getAssetPath("/share/farm.jpg", "")).toBe("/share/farm.jpg");
  });
});
