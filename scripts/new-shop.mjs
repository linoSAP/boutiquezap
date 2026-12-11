// Usage : npm run new-shop -- mon-client "Nom de la boutique" 2376XXXXXXXX
import fs from "node:fs";
import path from "node:path";

const [slug, name, whatsapp] = process.argv.slice(2);
if (!slug || !name || !whatsapp) {
  console.log('Usage : npm run new-shop -- <slug> "<Nom de la boutique>" <whatsapp ex: 2376XXXXXXXX>');
  process.exit(1);
}
if (!/^[a-z0-9-]+$/.test(slug)) {
  console.log("Le slug ne doit contenir que des minuscules, chiffres et tirets.");
  process.exit(1);
}
const file = path.join("shops", `${slug}.json`);
if (fs.existsSync(file)) {
  console.log(`${file} existe déjà.`);
  process.exit(1);
}
fs.mkdirSync(path.join("public", "shops", slug), { recursive: true });
const shop = {
  slug,
  name,
  tagline: "",
  whatsapp: whatsapp.replace(/\D/g, ""),
  accent: "#15803d",
  deliveryNote: "",
  paymentNote: "",
  products: [
    {
      id: "produit-1",
      name: "Nom du produit",
      price: 5000,
      category: "Catégorie",
      description: "Description courte.",
      image: `/shops/${slug}/produit-1.jpg`,
    },
  ],
};
fs.writeFileSync(file, JSON.stringify(shop, null, 2) + "\n");
console.log(`Créé : ${file}`);
console.log(`1. Mets les photos dans public/shops/${slug}/ puis lance : npm run optimize`);
console.log(`2. Remplis ${file} (produits, prix, couleur, numéros Mobile Money).`);
console.log(`3. git add . && git commit -m "boutique ${slug}" && git push  (mise en ligne automatique)`);
console.log(`Lien du client : /${slug}`);
