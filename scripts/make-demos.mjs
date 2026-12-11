// Génère 3 boutiques de démonstration avec visuels provisoires.
// Remplace ensuite les images par de vraies photos avant de lancer les pubs.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const demos = [
  {
    slug: "demo-mode",
    name: "Chic Avenue",
    tagline: "Mode femme et homme, livraison à Yaoundé et Douala",
    accent: "#be185d",
    colors: ["#fbcfe8", "#f472b6"],
    delivery: "Livraison à Yaoundé et Douala sous 24 à 48h.",
    payment: "Orange Money ou MTN MoMo à la livraison ou avant.",
    products: [
      ["robe-satin-rouge", "Robe satin rouge", 18000, "Robes", "Robe en satin, coupe élégante, idéale pour les fêtes."],
      ["ensemble-pagne", "Ensemble pagne moderne", 25000, "Pagne", "Ensemble haut et jupe en pagne wax, sur mesure possible."],
      ["chemise-lin", "Chemise en lin homme", 12000, "Homme", "Chemise légère en lin, plusieurs tailles disponibles."],
      ["robe-soiree-noire", "Robe de soirée noire", 30000, "Robes", "Robe longue pour mariages et réveillons."],
      ["costume-slim", "Costume slim 2 pièces", 55000, "Homme", "Costume ajusté, veste et pantalon."],
      ["sac-main-cuir", "Sac à main simili cuir", 15000, "Accessoires", "Sac à main spacieux, plusieurs coloris."],
    ],
  },
  {
    slug: "demo-patisserie",
    name: "Douceurs de Yaoundé",
    tagline: "Gâteaux et buffets pour toutes vos fêtes",
    accent: "#b45309",
    colors: ["#fde68a", "#f59e0b"],
    delivery: "Commande 48h à l'avance. Livraison à Yaoundé.",
    payment: "Avance de 50 % par Mobile Money pour confirmer la commande.",
    products: [
      ["gateau-anniversaire", "Gâteau d'anniversaire", 20000, "Gâteaux", "Gâteau personnalisé, 10 à 12 parts, message au choix."],
      ["gateau-mariage", "Pièce montée mariage", 120000, "Gâteaux", "Pièce montée sur 3 étages, sur devis selon le nombre d'invités."],
      ["plateau-beignets", "Plateau de beignets (50)", 10000, "Buffet", "50 beignets frais, parfaits pour réunions et cérémonies."],
      ["mini-pizzas", "Mini pizzas (30)", 15000, "Buffet", "30 mini pizzas garnies, livrées chaudes."],
      ["cupcakes-12", "Boîte de 12 cupcakes", 9000, "Gâteaux", "12 cupcakes décorés, parfums assortis."],
      ["jus-maison-5l", "Jus maison 5 litres", 6000, "Boissons", "Jus naturel gingembre, bissap ou ananas."],
    ],
  },
  {
    slug: "demo-cosmetiques",
    name: "Nature Éclat Beauté",
    tagline: "Soins naturels pour la peau et les cheveux",
    accent: "#047857",
    colors: ["#a7f3d0", "#10b981"],
    delivery: "Livraison partout au Cameroun, expédition en agence.",
    payment: "Paiement Mobile Money avant expédition.",
    products: [
      ["beurre-karite", "Beurre de karité pur", 4000, "Corps", "Beurre de karité brut, 250 g, hydratation intense."],
      ["huile-ricin", "Huile de ricin noire", 5000, "Cheveux", "Huile pour pousse et fortification des cheveux, 120 ml."],
      ["savon-noir", "Savon noir africain", 2500, "Corps", "Savon noir traditionnel, nettoie et exfolie en douceur."],
      ["serum-visage", "Sérum éclat visage", 9000, "Visage", "Sérum au citron et vitamine C, 30 ml."],
      ["pack-cheveux", "Pack soins cheveux crépus", 18000, "Cheveux", "Shampoing, masque et huile, routine complète."],
      ["gommage-corps", "Gommage corps café", 6000, "Corps", "Gommage au café et sucre, peau douce dès la première utilisation."],
    ],
  },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
function wrap(text, max = 16) {
  const words = text.split(" ");
  const lines = [""];
  for (const w of words) {
    const cur = lines[lines.length - 1];
    if ((cur + " " + w).trim().length > max) lines.push(w);
    else lines[lines.length - 1] = (cur + " " + w).trim();
  }
  return lines.slice(0, 3);
}

for (const d of demos) {
  const dir = path.join("public", "shops", d.slug);
  fs.mkdirSync(dir, { recursive: true });
  for (const [i, [id, name]] of d.products.entries()) {
    const lines = wrap(name);
    const tspans = lines
      .map((l, k) => `<text x="400" y="${420 + (k - (lines.length - 1) / 2) * 62}" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-size="52" font-weight="700" fill="#ffffff">${esc(l)}</text>`)
      .join("");
    const r = 120 + (i % 3) * 30;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${d.colors[0]}"/><stop offset="1" stop-color="${d.colors[1]}"/></linearGradient></defs><rect width="800" height="800" fill="url(#g)"/><circle cx="${560 + i * 10}" cy="${200}" r="${r}" fill="#ffffff" fill-opacity="0.22"/><circle cx="170" cy="660" r="${r - 40}" fill="#ffffff" fill-opacity="0.18"/>${tspans}</svg>`;
    await sharp(Buffer.from(svg)).jpeg({ quality: 82 }).toFile(path.join(dir, `${id}.jpg`));
  }
  const shop = {
    slug: d.slug,
    name: d.name,
    tagline: d.tagline,
    whatsapp: "237600000000",
    accent: d.accent,
    deliveryNote: d.delivery,
    paymentNote: d.payment,
    demo: true,
    products: d.products.map(([id, name, price, category, description]) => ({
      id, name, price, category, description, image: `/shops/${d.slug}/${id}.jpg`,
    })),
  };
  fs.writeFileSync(path.join("shops", `${d.slug}.json`), JSON.stringify(shop, null, 2) + "\n");
}
console.log("Démos générées.");
