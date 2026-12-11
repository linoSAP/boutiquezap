// Génère les illustrations des boutiques de démo (JPG) et les motifs wax (SVG).
// Usage : node scripts/make-art.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { MODE } from "./art/mode.mjs";
import { PASTRY } from "./art/pastry.mjs";
import { COSMETICS } from "./art/cosmetics.mjs";
import { wax, WAX } from "./art/lib.mjs";

const SETS = {
  "demo-mode": {
    "robe-satin-rouge": MODE.robeSatin, "ensemble-pagne": MODE.ensemblePagne, "chemise-lin": MODE.chemiseLin,
    "robe-soiree-noire": MODE.robeSoiree, "costume-slim": MODE.costumeSlim, "sac-main-cuir": MODE.sacMain,
  },
  "demo-patisserie": {
    "gateau-anniversaire": PASTRY.gateauAnniv, "gateau-mariage": PASTRY.pieceMontee, "plateau-beignets": PASTRY.plateauBeignets,
    "mini-pizzas": PASTRY.miniPizzas, "cupcakes-12": PASTRY.cupcakes, "jus-maison-5l": PASTRY.jusMaison,
  },
  "demo-cosmetiques": {
    "beurre-karite": COSMETICS.beurreKarite, "huile-ricin": COSMETICS.huileRicin, "savon-noir": COSMETICS.savonNoir,
    "serum-visage": COSMETICS.serumVisage, "pack-cheveux": COSMETICS.packCheveux, "gommage-corps": COSMETICS.gommageCafe,
  },
};

for (const [slug, items] of Object.entries(SETS)) {
  const dir = path.join("public", "shops", slug);
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir)) fs.unlinkSync(path.join(dir, f));
  for (const [id, draw] of Object.entries(items)) {
    await sharp(Buffer.from(draw())).resize(900, 900).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(dir, `${id}.jpg`));
  }
}

// Motifs wax réutilisables dans les bannières (CSS background-image).
fs.mkdirSync(path.join("public", "patterns"), { recursive: true });
for (const [name, colors] of Object.entries(WAX)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><defs>${wax("p", colors)}</defs><rect width="100" height="100" fill="url(#p)"/></svg>`;
  fs.writeFileSync(path.join("public", "patterns", `wax-${name}.svg`), svg);
}
console.log("Illustrations et motifs générés.");
