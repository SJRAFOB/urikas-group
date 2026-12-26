/**
 * Termine la démonstration GitHub Pages, après `next build` en mode export.
 * - crée les images réduites demandées par les pages ;
 * - range les pages aux bonnes adresses : /en/farm/ devient /farm/, /fr/ice-haven/ devient /fr/icehaven/.
 * Lancé par .github/workflows/demo.yml.
 */
import { cp, mkdir, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { businessIds, sites } from "../src/config/sites.ts";
import { defaultLocale, locales } from "../src/i18n/locales.ts";

const out = "out";
const base = process.env.NEXT_PUBLIC_BASE_PATH;
if (!base) throw new Error("NEXT_PUBLIC_BASE_PATH manquant");

// Dossier interne : dossier public (mêmes noms que les sous-domaines).
const folders = { farm: "farm", "ice-haven": "icehaven", "real-estate": "realestate", construction: "construction" };

const pages = (await Promise.all(locales.map(async (locale) => {
  const files = await readdir(path.join(out, locale), { recursive: true });
  return files.filter((file) => file.endsWith(".html")).map((file) => path.join(out, locale, file));
}))).flat();
const html = (await Promise.all(pages.map((page) => readFile(page, "utf8")))).join("");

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

for (const locale of locales) {
  // L'anglais est à la racine, les autres langues dans leur dossier (/fr/, /yo/...).
  const target = locale === defaultLocale ? out : `${out}/${locale}`;
  for (const [from, to] of Object.entries(folders)) {
    if (`${out}/${locale}/${from}` !== `${target}/${to}`) await rename(`${out}/${locale}/${from}`, `${target}/${to}`);
  }
  await cp(`${out}/${locale}/group`, target, { recursive: true });
  await rm(`${out}/${locale}/group`, { recursive: true });
}
await rm(`${out}/${defaultLocale}`, { recursive: true });

// Page d'erreur de GitHub Pages : un seul fichier pour toutes les sociétés, donc aux couleurs du groupe.
const texts = JSON.parse(await readFile("messages/en.json", "utf8"));
const links = businessIds.map((id) => {
  const { subdomain, tile, onTile } = sites[id];
  return `<li><a href="${base}/${subdomain}/" style="background:${tile};color:${onTile}">${texts.sites[id].name}</a></li>`;
}).join("");

await writeFile(`${out}/404.html`, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<meta name="robots" content="noindex"><title>${texts.notFound.title} | ${texts.sites.group.name}</title>
<link rel="icon" href="${base}/logos/group/favicon-32.png">
<style>
*{box-sizing:border-box;margin:0}
body{min-height:100vh;display:flex;flex-direction:column;font-family:Montserrat,system-ui,sans-serif;color:#2b2b2b;background:${sites.group.background} url(${base}/images/patterns/group.svg)}
main{flex:1;width:100%;max-width:60rem;margin:auto;padding:3rem 1rem}
h1{margin-top:1.5rem;font-size:clamp(2.2rem,8vw,4rem);line-height:1.05;letter-spacing:-.02em;max-width:14ch}
main p{margin:1.25rem 0 2rem;font-size:1.15rem;line-height:1.6}
.home{display:inline-flex;align-items:center;min-height:3rem;padding:0 1.5rem;border-radius:99px;background:#2b2b2b;color:#fff;font-weight:600;text-decoration:none}
ul{list-style:none;padding:0;margin-top:3rem;display:grid;gap:.75rem;grid-template-columns:repeat(auto-fit,minmax(9.5rem,1fr))}
li a{display:flex;align-items:end;height:100%;min-height:7rem;padding:1rem;border-radius:1.75rem;font-weight:700;font-size:1.05rem;line-height:1.2;text-decoration:none}
a:hover{text-decoration:underline}
:focus-visible{outline:3px solid #2b2b2b;outline-offset:3px}
footer{padding:1.5rem 1rem;text-align:center;font-size:.9rem;background:#2b2b2b;color:#fff}
footer a{color:#fff;font-weight:600}
footer :focus-visible{outline-color:#fff}
</style></head><body><main>
<img src="${base}/logos/group/icone-1024.png" alt="${texts.sites.group.name}" width="88" height="88">
<h1>${texts.notFound.title}</h1><p>${texts.notFound.body}</p>
<a class="home" href="${base}/">${texts.notFound.action}</a>
<ul>${links}</ul></main>
<footer>Website by <a href="https://sjrafob.github.io" target="_blank" rel="noopener">SJRAFOB</a></footer>
</body></html>
`);
console.log(`${pages.length} pages, ${images.length} images réduites`);
