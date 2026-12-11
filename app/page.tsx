import Link from "next/link";
import { getAllShops } from "@/lib/shops";
import { formatPrice } from "@/lib/format";
import { MAINTENANCE_PRICE, OFFERS, SERVICE_NAME, SERVICE_WHATSAPP } from "@/lib/config";
import { whatsappLink } from "@/lib/whatsapp";

export default function Home() {
  const demos = getAllShops().filter((s) => s.demo);
  const wa = (msg: string) => whatsappLink(SERVICE_WHATSAPP, msg);

  return (
    <div className="landing" style={{ ["--accent" as string]: "#15803d" }}>
      <header className="shop-header">
        <span className="brand">{SERVICE_NAME}</span>
        <a className="cart-btn" href={wa("Bonjour, je veux une boutique en ligne pour mon activité.")}>
          Nous écrire
        </a>
      </header>

      <main className="wrap">
        <section className="hero big-hero">
          <h1>Votre boutique en ligne, prête en 48h</h1>
          <p className="lead">
            Fini les captures d'écran de prix. Vos clients choisissent leurs produits, et la commande arrive toute faite sur votre
            WhatsApp.
          </p>
          <a className="cta inline" href={wa("Bonjour, je veux une boutique en ligne pour mon activité.")}>
            Je veux ma boutique sur WhatsApp
          </a>
        </section>

        <section>
          <h2 className="sub">Comment ça marche</h2>
          <ol className="steps">
            <li><strong>Vous nous envoyez</strong> vos photos, noms et prix sur WhatsApp.</li>
            <li><strong>On crée</strong> votre boutique avec un lien à vous, sous 48h.</li>
            <li><strong>Vous partagez</strong> le lien sur Facebook, WhatsApp, Instagram. Les commandes arrivent sur votre WhatsApp.</li>
          </ol>
        </section>

        {demos.length > 0 && (
          <section>
            <h2 className="sub">Voyez des exemples</h2>
            <div className="demo-list">
              {demos.map((d) => (
                <Link key={d.slug} href={`/${d.slug}`} className="demo">
                  <img src={d.products[0]?.image} alt="" />
                  <strong>{d.name}</strong>
                  <span className="muted small">{d.tagline}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="sub">Nos offres</h2>
          <div className="offers">
            {OFFERS.map((o) => (
              <div key={o.name} className={o.highlight ? "offer hl" : "offer"}>
                <h3>{o.name}</h3>
                <div className="price big">{formatPrice(o.price)}</div>
                <ul>
                  {o.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a className="cta" href={wa(`Bonjour, je veux l'offre ${o.name} pour ma boutique.`)}>
                  Choisir {o.name}
                </a>
              </div>
            ))}
          </div>
          <p className="muted center">
            Paiement en 2 fois : 50 % à la commande, le reste à la livraison. Modifications après la période incluse :{" "}
            {formatPrice(MAINTENANCE_PRICE)} par mois.
          </p>
        </section>
      </main>
    </div>
  );
}
