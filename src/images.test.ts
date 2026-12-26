import { readdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";

const folder = path.join(process.cwd(), "public");
const images = readdirSync(folder, { recursive: true, encoding: "utf8" }).filter((file) =>
  /\.(jpe?g|png|webp|avif)$/i.test(file),
);

describe("images publiques", () => {
  it("contient des photos de la ferme", () => {
    expect(images.some((file) => /images[\\/]farm/.test(file))).toBe(true);
  });

  // Les photos d'origine contiennent la position GPS exacte de la ferme.
  it.each(images)("%s ne contient aucune métadonnée personnelle", async (file) => {
    const { exif, xmp, iptc } = await sharp(path.join(folder, file)).metadata();
    expect({ exif, xmp, iptc }).toEqual({ exif: undefined, xmp: undefined, iptc: undefined });
  });
});
