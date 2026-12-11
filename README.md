# BoutiqueZap : mini-boutiques avec commande WhatsApp

Une seule application, plusieurs boutiques. Chaque boutique = un fichier `shops/<slug>.json` + un dossier de photos `public/shops/<slug>/`.
Le client de ton client compose son panier, clique sur « Envoyer ma commande sur WhatsApp » et la commande arrive toute faite sur le WhatsApp du vendeur.
Aucune base de données, aucune API WhatsApp.

## Démarrer en local
```bash
npm install
cp .env.example .env.local   # puis remplis ton numéro et l'URL du site
npm run dev                  # http://localhost:3000
```

## Livrer une boutique à un client (5 à 15 min)
```bash
npm run new-shop -- mon-client "Nom de la boutique" 2376XXXXXXXX
```
1. Mets les photos du client dans `public/shops/mon-client/`, puis `npm run optimize -- mon-client` (réduit les photos de téléphone en JPEG léger).
2. Édite `shops/mon-client.json` : produits (`id` sans espaces ni accents, c'est le lien du produit), prix, catégories, couleur (`accent`), `deliveryNote`, `paymentNote` (numéros Mobile Money du vendeur, affichés dans le panier).
3. Teste en local : `/mon-client`.
4. `git add . && git commit -m "boutique mon-client" && git push` : la mise en ligne est automatique.
5. Envoie au client son lien : `https://ton-site/mon-client`, et un lien par produit : `https://ton-site/mon-client/<id-du-produit>` (à coller sous ses publications Facebook).

Produit épuisé : ajoute `"inStock": false` sur le produit.

## Mise en ligne
- Dépôt GitHub, puis import dans Vercel.
- Variables d'environnement (toutes optionnelles, des valeurs par défaut existent sauf l'URL) : `NEXT_PUBLIC_SITE_URL` (URL publique, sert aux aperçus Facebook et WhatsApp) et `NEXT_PUBLIC_SERVICE_WHATSAPP` (ton numéro pour la page de vente, par défaut +237 6 95 74 92 09) et `NEXT_PUBLIC_SERVICE_PIXEL_ID` (pixel Meta de la page de vente, pour mesurer les clics WhatsApp des pubs). Les statistiques de visites passent par Vercel Analytics, à activer dans l'onglet Analytics du projet.
- Attention : les conditions de Vercel réservent le plan Hobby à un usage non commercial. À vérifier, et passer en Pro dès que les ventes arrivent.

## Avant de lancer les pubs
- Les 3 démos (`demo-mode`, `demo-patisserie`, `demo-cosmetiques`) ont des illustrations vectorielles : remplace-les par de vraies photos (mêmes noms de fichiers) ou régénère avec `node scripts/make-art.mjs`.
- Dans les 3 fichiers `shops/demo-*.json`, mets TON numéro WhatsApp dans `whatsapp` : un prospect qui teste une commande t'écrit directement, c'est ton meilleur argument de vente.
- Change le nom du service dans `lib/config.ts` (`SERVICE_NAME`) ainsi que les prix si besoin.

## Offre Premium
- Domaine client : ajoute-le dans Vercel (Settings > Domains) puis dans `lib/domains.ts`, par exemple `"chicavenue.com": "chic-avenue"`. L'accueil du domaine affiche la boutique (les liens produits gardent `/slug`).
- Pixel Facebook : mets l'identifiant (chiffres) dans `metaPixelId` du fichier JSON. Événements suivis : PageView, AddToCart, InitiateCheckout.

## Limites volontaires de cette V1
- Le vendeur ne modifie pas sa boutique lui-même : tu le fais (c'est ta maintenance mensuelle).
- Pas de paiement en ligne : le vendeur confirme sur WhatsApp et se fait payer en Mobile Money directement.
- Les aperçus Facebook exigent des images JPG ou PNG (pas SVG).
