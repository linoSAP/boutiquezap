// Tout ce qui se change en un seul endroit : nom du service, prix, contact.
export const SERVICE_NAME = "BoutiqueZap"; // nom provisoire, change-le ici
export const SERVICE_WHATSAPP = process.env.NEXT_PUBLIC_SERVICE_WHATSAPP || "237695749209";
export const SERVICE_PHONE_DISPLAY = "+237 6 95 74 92 09";
// Pixel Meta de la page de vente (optionnel). Sans lui, le site fonctionne sans suivi publicitaire.
export const SERVICE_PIXEL_ID = process.env.NEXT_PUBLIC_SERVICE_PIXEL_ID || "";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const OFFERS = [
  {
    name: "Starter",
    price: 35000,
    features: [
      "Boutique en ligne jusqu'à 15 produits",
      "Panier + commande envoyée sur votre WhatsApp",
      "Un lien partageable par produit (pour vos publications)",
      "Mise en ligne en 48h",
    ],
  },
  {
    name: "Standard",
    price: 60000,
    highlight: true,
    features: [
      "Jusqu'à 50 produits avec catégories",
      "Vos couleurs et votre logo",
      "Vos numéros Mobile Money affichés pour le paiement",
      "1 mois de modifications incluses",
    ],
  },
  {
    name: "Premium",
    price: 100000,
    features: [
      "Tout le pack Standard",
      "Votre propre nom de domaine (achat du domaine à votre charge)",
      "Pixel Facebook installé pour vos publicités",
      "3 mois de modifications incluses",
    ],
  },
];
export const MAINTENANCE_PRICE = 5000; // par mois
