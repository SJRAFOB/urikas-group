/**
 * Termine la démonstration GitHub Pages, après `next build` en mode export.
 * - crée les images réduites demandées par les pages ;
 * - range les pages aux bonnes adresses : /en/farm/ devient /farm/.
 * Lancé par .github/workflows/demo.yml.
 */
import { cp, mkdir, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const out = "out";
const base = process.env.NEXT_PUBLIC_BASE_PATH;
if (!base) throw new Error("NEXT_PUBLIC_BASE_PATH manquant");

// Dossier interne : dossier public (mêmes noms que les sous-domaines).
const folders = { farm: "farm", "ice-haven": "icehaven", "real-estate": "realestate", construction: "construction" };

const pages = (await readdir(`${out}/en`, { recursive: true })).filter((file) => file.endsWith(".html"));
const html = (await Promise.all(pages.map((page) => readFile(path.join(out, "en", page), "utf8")))).join("");

const images = [...new Set(html.match(/\/_img\/\d+\/[^"\s\\,]+?\.webp(?=["\s\\,])/g))];
if (images.length === 0) throw new Error("Aucune image trouvée dans les pages");
await Promise.all(images.map(async (image) => {
  const [, width, source] = image.match(/^\/_img\/(\d+)\/(.+)\.webp$/);
  await mkdir(path.dirname(out + image), { recursive: true });
  await sharp(path.join("public", source))
    .resize({ width: Number(width), withoutEnlargement: true })
    .webp({ quality: 75 })
    .toFile(out + image);
}));

for (const [from, to] of Object.entries(folders)) await rename(`${out}/en/${from}`, `${out}/${to}`);
await cp(`${out}/en/group`, out, { recursive: true });
await rm(`${out}/en`, { recursive: true });

await writeFile(`${out}/404.html`, `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<meta name="robots" content="noindex"><title>Page not found</title>
<body style="font-family:system-ui;margin:4rem 1.5rem"><h1>This page does not exist</h1>
<p><a href="${base}/">Go to the Urikas Group home page</a></p></body></html>
`);
console.log(`${pages.length} pages, ${images.length} images réduites`);
