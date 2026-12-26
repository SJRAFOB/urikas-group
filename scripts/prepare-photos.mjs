/**
 * Prépare les photos de la ferme pour le site : npm run photos
 * - redresse et réduit chaque photo, puis la convertit en WebP ;
 * - supprime toutes les métadonnées, dont la position GPS (sharp le fait par défaut).
 * Les originaux, hors du dépôt, ne sont jamais modifiés.
 */
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = path.resolve(process.argv[2] ?? "../media/Urikas Farm");
const destination = path.resolve("public/images/farm");

/** nom sur le site : photo d'origine */
const photos = {
  "pepper-field-sunset": "PXL_20261122_163733952.PANO.jpg",
  "pepper-rows": "PXL_20261122_163610662.RAW-01.jpg",
  "field-rows-day": "PXL_20261226_063745742.RAW-01.COVER.jpg",
  "plantain-grove": "PXL_20261226_062914259.RAW-01.COVER.jpg",
  "irrigation-pipe": "PXL_20261226_063801196.RAW-01.COVER.jpg",
  "water-tanks": "PXL_20261226_064226882.RAW-01.COVER.jpg",
  "dried-corn": "PXL_20261226_064318418.RAW-01.COVER.jpg",
};

await mkdir(destination, { recursive: true });

// Une photo à la fois : les originaux sont très grands (jusqu'à 50 mégapixels).
for (const [name, file] of Object.entries(photos)) {
  const output = path.join(destination, `${name}.webp`);
  await sharp(path.join(source, file))
    .rotate()
    .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 76 })
    .toFile(output);
  console.log(`${name}.webp : ${Math.round((await stat(output)).size / 1024)} Ko`);
}
