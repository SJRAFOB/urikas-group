/**
 * Prépare les photos du site : npm run photos
 * Seules les images manquantes sont créées. Pour en refaire une, la supprimer avant.
 * - photos de la ferme : originaux dans ../media (jamais modifiés, hors du dépôt) ;
 * - photos libres de droits : téléchargées depuis Unsplash.
 * Chaque image est réduite, convertie en WebP et vidée de ses métadonnées
 * (dont la position GPS : sharp les supprime par défaut).
 * Le fichier IMAGES-CREDITS.md est régénéré à chaque fois.
 */
import { existsSync } from "node:fs";
import { mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const farmSource = path.resolve(process.argv[2] ?? "../media/Urikas Farm");
const destination = path.resolve("public/images");

/** crop : zone gardée, en fractions de l'image [gauche, haut, largeur, hauteur]. */
const farmPhotos = [
  { name: "farm/pepper-field-sunset", file: "PXL_20261122_163733952.PANO.jpg" },
  { name: "farm/field-rows-day", file: "PXL_20261226_063745742.RAW-01.COVER.jpg" },
  { name: "farm/plantain-grove", file: "PXL_20261226_062914259.RAW-01.COVER.jpg" },
  { name: "farm/irrigation-pipe", file: "PXL_20261226_063801196.RAW-01.COVER.jpg" },
  { name: "farm/water-tanks", file: "PXL_20261226_064226882.RAW-01.COVER.jpg" },
  { name: "farm/sunrise-rows", file: "PXL_20261226_063106979.RAW-01.COVER.jpg" },
  { name: "farm/second-farm", file: "PXL_20261122_171933484.RAW-01.jpg" },
  { name: "poultry/chickens", file: "PXL_20261122_164503225.RAW-01.jpg", crop: [0.1, 0.2, 0.3, 0.34] },
  { name: "poultry/turkeys", file: "PXL_20261122_164950111.RAW-01.jpg", crop: [0, 0.2, 0.53, 0.66] },
  { name: "poultry/ducks", file: "PXL_20261122_164452338.RAW-01.jpg", crop: [0.05, 0.28, 0.85, 0.52] },
  { name: "products/corn", file: "PXL_20261226_064318418.RAW-01.COVER.jpg", crop: [0.17, 0.43, 0.48, 0.37] },
];

const stockPhotos = [
  { name: "products/peppers", id: "WJ5mej6mWi4", author: "Timothy L Brock", photo: "1567539549213-cc1697632146" },
  { name: "products/bell-peppers", id: "jiHLX4W6Klc", author: "Arthur Tseng", photo: "1769515370665-b6776f12b190" },
  { name: "products/tomatoes", id: "DZumHRD1f1s", author: "Martins Cardoso", photo: "1767978529638-ff1faefa00c5" },
  { name: "products/plantains", id: "5T3P1p2ZCcE", author: "Jason Leung", photo: "1774125364917-5980fa2fba54", crop: [0.1, 0.42, 0.58, 0.58] },
  { name: "products/cucumbers", id: "2GiRcLP_jkI", author: "Harshal S. Hirve", photo: "1449300079323-02e209d9d3a6" },
  { name: "products/watermelons", id: "2TYrR2IB72s", author: "Inbal Cohen", photo: "1563015181-85d2e7c46e20" },
  // Marchés : recadrés sur les étals, sans visage reconnaissable.
  { name: "markets/bodija", id: "cnVn4Gg4b00", author: "Tunde Buremo", photo: "1734255026082-82fdc81991f0", crop: [0, 0.62, 1, 0.38] },
  { name: "markets/ogere", id: "ME416b6sp2I", author: "Omotayo Tajudeen", photo: "1585540083814-ea6ee8af9e4f", crop: [0, 0.46, 1, 0.54] },
  { name: "markets/ojaOba", id: "tLZU4kcF058", author: "sheyi owolabi", photo: "1565958923272-e96dbb1e8414" },
  { name: "real-estate/house", id: "7W6O8y7U30s", author: "Ferdinand Asakome", photo: "1643297551340-19d8ad4f20ad" },
  { name: "construction/building-site", id: "rpyO1YBI6bU", author: "Divaris Shirichena", photo: "1787672357652-b1c8c1d17dc8" },
  { name: "ice-haven/ice-block", id: "XXtIJuB2XGE", author: "REGINE THOLEN", photo: "1775126703312-b25d1ece9cbb" },
  { name: "ice-haven/bottles-on-ice", id: "Go195Mdy8ws", author: "Barney Goodman", photo: "1787038728229-47363c456318" },
  { name: "real-estate/apartments", id: "-W9baa2VIBU", author: "Joshua Oluwagbemiga", photo: "1531300365552-da5abe58a725" },
  { name: "real-estate/small-house", id: "kFAlfvvWh6Q", author: "Mạnh Ngô", photo: "1790059634292-a092e1eb3545" },
  { name: "real-estate/street", id: "BE9-swZtUa8", author: "Mac Nzombola", photo: "1752622176337-5d9315e2df6e" },
  { name: "real-estate/courtyard-house", id: "QYVarY4t49o", author: "Vitalis Nwenyi", photo: "1745725427804-4d94df0c5eb7" },
  { name: "real-estate/white-house", id: "40fiwxjjlaQ", author: "Brian Zajac", photo: "1757361652977-218a1173e8d6" },
  { name: "construction/plans", id: "Yn8D5B8C-eY", author: "Lucas Kepner", photo: "1603901622056-0a5bee231395" },
  { name: "construction/walls", id: "NIwHkp-Nhok", author: "Divaris Shirichena", photo: "1787672358388-0560d8940f03" },
  { name: "construction/roof", id: "6PIUZip2R_k", author: "Alexander von Schulz", photo: "1772920908982-7c6e630f668b" },
  { name: "construction/paint", id: "eQ-8iUrb07g", author: "Karl Solano", photo: "1599619585752-c3edb42a414c" },
  { name: "construction/brick-house", id: "ly75BRc1eKI", author: "Divaris Shirichena", photo: "1787672358452-90b5ddc467e5" },
  { name: "construction/two-floors", id: "VggmWsUgA10", author: "Divaris Shirichena", photo: "1787672358208-94075d85ab7d" },
  { name: "construction/small-building", id: "_zT6QbR10Cw", author: "Anas Malik", photo: "1653150598883-e3f716a4af3d" },
  { name: "construction/sketch", id: "0w1MiTY78h0", author: "Ryan Ancill", photo: "1599420186985-5c3d1a038e84" },
  { name: "real-estate/rooms/smallHouse-living", id: "1r0vpyFaQvs", author: "Shiv Eshwath Aadhi", photo: "1787784543471-7a0ee77be322" },
  { name: "real-estate/rooms/smallHouse-kitchen", id: "aNxVZkqr8kw", author: "Mahrous Houses", photo: "1612769732688-b7d111799dca" },
  { name: "real-estate/rooms/smallHouse-bedroom", id: "7Oy8otEwDgw", author: "Alex Tyson", photo: "1721738860451-2a0533cec21a" },
  { name: "real-estate/rooms/street-living", id: "g088A6P6ywU", author: "RETRATO INMOBILIARIO", photo: "1762810951632-68c9f197cf33" },
  { name: "real-estate/rooms/street-kitchen", id: "Vcrg4HzaQqY", author: "Meklay YOTKHAMSAY", photo: "1772476361206-958e402f98d3" },
  { name: "real-estate/rooms/street-bedroom", id: "D5UtURCyjIY", author: "Point3D Commercial Imaging Ltd.", photo: "1630699293277-4d3f2522b7cb" },
  { name: "real-estate/rooms/courtyardHouse-living", id: "oGJLFNnD_Ek", author: "Parth Savani", photo: "1771577067936-680c2f795e5f" },
  { name: "real-estate/rooms/courtyardHouse-kitchen", id: "J05vD7ypEcA", author: "Sanju Pandita", photo: "1713514023762-b3995318dc94" },
  { name: "real-estate/rooms/courtyardHouse-bedroom", id: "8HJ1w5qOVdo", author: "Clay Banks", photo: "1712940806345-ea8ce290956e" },
  { name: "real-estate/rooms/whiteHouse-living", id: "oz3lJFEZiQM", author: "Seyed Amir Mohammad Tabatabaee", photo: "1780147343308-7ede77816ee6" },
  { name: "real-estate/rooms/whiteHouse-kitchen", id: "nTqR3B3dp-Q", author: "Clay Banks", photo: "1757387240036-d7eb9b096c40" },
  { name: "real-estate/rooms/whiteHouse-bedroom", id: "AJCs3SvOzRg", author: "Point3D Commercial Imaging Ltd.", photo: "1631048501786-4e97f20eac71" },
  { name: "real-estate/ibadan", id: "V5w1Gp67lg8", author: "Tunde Buremo", photo: "1783260606348-bb2deaa215a3" },
  { name: "construction/stage-walls", id: "TPhe0yAgx_0", author: "Divaris Shirichena", photo: "1787672357554-33d87093fc57" },
  { name: "construction/stage-roof", id: "YtYt4vSBNpc", author: "Divaris Shirichena", photo: "1787672358345-642ddaae7785" },
  { name: "construction/stage-plaster", id: "mVL7i-WWzSU", author: "Divaris Shirichena", photo: "1787672358592-774a573fb251" },
  { name: "construction/stage-finished", id: "RxCtXB_eqng", author: "Divaris Shirichena", photo: "1787672357680-c354c1b28651" },
  { name: "construction/modern-house", id: "hPu2n_SfV7Q", author: "Alef Morais", photo: "1760067537293-6b30141d6a52" },
  { name: "construction/upper-floor", id: "YaDE_3e7g_0", author: "Jansen Omoro", photo: "1672072830247-85ac23671e96" },
];

const outputOf = ({ name }) => path.join(destination, `${name}.webp`);
const isMissing = (photo) => !existsSync(outputOf(photo));

async function save(input, { name, crop }, size) {
  const output = outputOf({ name });
  await mkdir(path.dirname(output), { recursive: true });

  // Redresser d'abord : le recadrage se fait sur l'image à l'endroit.
  const { data, info } = await sharp(input)
    .rotate()
    .resize({ width: 3000, height: 3000, fit: "inside", withoutEnlargement: true })
    .toBuffer({ resolveWithObject: true });
  let image = sharp(data);
  if (crop) {
    const [left, top, width, height] = crop;
    image = image.extract({
      left: Math.round(left * info.width),
      top: Math.round(top * info.height),
      width: Math.floor(width * info.width),
      height: Math.floor(height * info.height),
    });
  }
  await image
    .resize({ width: size, height: size, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 76 })
    .toFile(output);
  console.log(`${name}.webp : ${Math.round((await stat(output)).size / 1024)} Ko`);
}

for (const photo of farmPhotos.filter(isMissing)) {
  await save(path.join(farmSource, photo.file), photo, photo.name.startsWith("farm/") ? 2000 : 1200);
}

// Petites images : elles peuvent se préparer en même temps.
await Promise.all(stockPhotos.filter(isMissing).map(async (photo) => {
  const response = await fetch(`https://images.unsplash.com/photo-${photo.photo}?w=2400&fm=jpg&q=85`);
  if (!response.ok) throw new Error(`${photo.name} : téléchargement refusé (${response.status})`);
  await save(Buffer.from(await response.arrayBuffer()), photo, 1200);
}));

// Images de partage (WhatsApp, Facebook) : logo sur fond blanc et bande de couleur.
const shareColors = {
  group: "#2B2B2B", farm: "#1F6F3F", "ice-haven": "#3BA7D9", "real-estate": "#C4622D", construction: "#E8A317",
};
await mkdir("public/share", { recursive: true });
await Promise.all(Object.entries(shareColors).map(async ([site, color]) => {
  const logo = await sharp(`public/logos/${site}/logo-complet-fond-blanc.jpg`)
    .resize({ width: 1000, height: 480, fit: "inside" })
    .toBuffer();
  const band = await sharp({ create: { width: 1200, height: 40, channels: 3, background: color } }).png().toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#FFFFFF" } })
    .composite([{ input: logo, gravity: "center" }, { input: band, gravity: "south" }])
    .jpeg({ quality: 85 })
    .toFile(`public/share/${site}.jpg`);
}));

const link = (id) => `https://unsplash.com/photos/${id}`;
await writeFile(
  "IMAGES-CREDITS.md",
  `# Crédits des images

Fichier créé par \`npm run photos\`. Ne pas le modifier à la main.

## Photos de la ferme

Prises sur place pour Urikas Farm.

${farmPhotos.map(({ name }) => `- \`${name}.webp\``).join("\n")}

## Photos libres de droits

Images d'illustration, à remplacer par de vraies photos dès que possible.
Elles ne montrent ni la glace, ni les maisons, ni les chantiers du groupe.
Licence : [Unsplash License](https://unsplash.com/license), usage commercial autorisé, crédit facultatif.

| Image | Auteur | Source |
|---|---|---|
${stockPhotos.map(({ name, author, id }) => `| \`${name}.webp\` | ${author} | ${link(id)} |`).join("\n")}
`,
);
