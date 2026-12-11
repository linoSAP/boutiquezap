// Réduit les photos de téléphone (souvent 3 à 5 Mo) : max 1000 px, JPEG qualité 80.
// Usage : npm run optimize            (toutes les boutiques)
//         npm run optimize -- mon-client
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const root = path.join("public", "shops");
const only = process.argv[2];
const dirs = fs.readdirSync(root).filter((d) => fs.statSync(path.join(root, d)).isDirectory() && (!only || d === only));

let done = 0;
for (const d of dirs) {
  for (const f of fs.readdirSync(path.join(root, d))) {
    if (!/\.(jpe?g|png|webp|heic)$/i.test(f)) continue;
    const src = path.join(root, d, f);
    const out = path.join(root, d, f.replace(/\.[^.]+$/, ".jpg"));
    const before = fs.statSync(src).size;
    if (before < 250 * 1024 && /\.jpe?g$/i.test(f)) continue; // déjà léger
    const buf = await sharp(src).rotate().resize({ width: 1000, height: 1000, fit: "inside", withoutEnlargement: true }).jpeg({ quality: 80 }).toBuffer();
    if (out !== src) fs.unlinkSync(src);
    fs.writeFileSync(out, buf);
    done++;
    console.log(`${d}/${f}: ${(before / 1024).toFixed(0)} Ko -> ${(buf.length / 1024).toFixed(0)} Ko`);
  }
}
console.log(`${done} image(s) optimisée(s).`);
