import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { sites, businessIds, getLinkedSites } from "./sites";

/** Luminance relative d'une couleur #RRGGBB (formule WCAG). */
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

describe("couleurs des sites", () => {
  it.each(Object.entries(sites))("%s : le texte blanc reste lisible", (_id, site) => {
    expect(contrast(site.brandDark, "#FFFFFF")).toBeGreaterThanOrEqual(4.5);
    expect(contrast(site.accent, "#FFFFFF")).toBeGreaterThanOrEqual(4.5);
    // Les cases portent aussi du petit texte : le minimum est de 4.5.
    expect(contrast(site.tile, site.onTile)).toBeGreaterThanOrEqual(4.5);
  });
});

describe("fonds de page", () => {
  it.each(Object.entries(sites))("%s : le texte reste lisible sur le fond et sur le motif", (_id, site) => {
    const pattern = readFileSync(`public/images/patterns/${site.logo}.svg`, "utf8");
    const colors = [site.background, ...(pattern.match(/#[0-9A-F]{6}/g) ?? [])];
    for (const color of colors) {
      expect(contrast(color, "#2B2B2B")).toBeGreaterThanOrEqual(7);
      // Les titres en couleur sont grands : le minimum est de 3.
      expect(contrast(color, site.brandDark)).toBeGreaterThanOrEqual(3);
    }
  });
});

describe("getLinkedSites", () => {
  it("remplace la société affichée par le groupe, à la même place", () => {
    expect(getLinkedSites("farm")).toEqual(["group", "ice-haven", "real-estate", "construction"]);
    expect(getLinkedSites("construction")).toEqual(["farm", "ice-haven", "real-estate", "group"]);
  });

  it("montre les quatre sociétés sur le site du groupe", () => {
    expect(getLinkedSites("group")).toEqual([...businessIds]);
  });
});

describe("images de partage", () => {
  it.each(Object.values(sites).map((site) => site.logo))("%s a une image", (logo) => {
    expect(existsSync(`public/share/${logo}.jpg`)).toBe(true);
  });
});
