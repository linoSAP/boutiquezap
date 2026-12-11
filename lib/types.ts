export type Product = {
  id: string;
  name: string;
  price: number;
  image: string; // chemin dans /public, ex: /shops/mon-shop/robe.jpg
  description?: string;
  category?: string;
  inStock?: boolean; // false = affiché "Épuisé"
};

export type Shop = {
  slug: string;
  name: string;
  tagline?: string;
  whatsapp: string; // format international sans +, ex: 237699000000
  accent?: string; // couleur principale, ex: #c2410c (assez foncée pour du texte blanc)
  pattern?: "sun" | "indigo" | "rose" | "leaf" | "terre"; // motif wax de la bannière
  logo?: string;
  currency?: string; // défaut FCFA
  deliveryNote?: string;
  paymentNote?: string; // ex: "Orange Money: 6XX XX XX XX (Nom) / MTN MoMo: ..."
  facebook?: string;
  instagram?: string;
  metaPixelId?: string;
  demo?: boolean;
  products: Product[];
};
