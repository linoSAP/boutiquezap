import Link from "next/link";
import { Check, ChevronRight, MessageCircle, Phone, ShieldCheck, Smartphone, Zap } from "lucide-react";
import { getAllShops, getShop } from "@/lib/shops";
import { formatPrice } from "@/lib/format";
import { MAINTENANCE_PRICE, OFFERS, SERVICE_NAME, SERVICE_PHONE_DISPLAY, SERVICE_PIXEL_ID, SERVICE_WHATSAPP } from "@/lib/config";
import { whatsappLink } from "@/lib/whatsapp";
import { WaLink } from "@/components/WaLink";
import { MetaPixel } from "@/components/MetaPixel";

const FAQ = [
  {
    q: "Comment mes clients me paient-ils ?",
    a: "Directement à vous, par Mobile Money ou à la livraison, comme vous le faites déjà. La boutique n'encaisse rien et ne touche pas à votre argent.",
  },
  {
    q: "Dois-je savoir utiliser un ordinateur ?",
    a: "Non. Vous m'envoyez les photos, les noms et les prix de vos produits sur WhatsApp. Je m'occupe de tout le reste.",
  },
  {
    q: "Sur quel WhatsApp arrivent les commandes ?",
    a: "Sur le vôtre, celui de votre boutique. Chaque boutique est reliée au numéro de son vendeur. Nous ne voyons ni ne recevons jamais vos commandes.",
  },
  {
    q: "Comment la commande arrive-t-elle ?",
    a: "Sous forme d'un message WhatsApp déjà rédigé sur votre numéro : produits, quantités, total, nom et quartier du client. Vous confirmez et vous livrez.",
  },
  {
    q: "Combien de temps pour être en ligne ?",
    a: "48 heures après réception de vos photos et de vos prix.",
  },
  {
    q: "Comment se passe le paiement de mon pack ?",
    a: "50 % à la commande et 50 % à la livraison de votre boutique, par Orange Money ou MTN MoMo. Vous voyez la boutique avant de payer le solde.",
  },
  {
    q: "Et si je veux ajouter des produits plus tard ?",
    a: `Les modifications sont incluses pendant 1 mois (Standard) ou 3 mois (Premium). Ensuite, l'entretien est à ${formatPrice(MAINTENANCE_PRICE)} par mois, sans engagement.`,
  },
  {
    q: "Puis-je avoir mon propre nom de domaine ?",
    a: "Oui, avec le pack Premium. L'achat du nom de domaine est à votre charge, je m'occupe de le brancher.",
  },
];

export default function Home() {
  const demos = getAllShops().filter((s) => s.demo);
  const mode = getShop("demo-mode");
  const wa = (msg: string) => whatsappLink(SERVICE_WHATSAPP, msg);
  const contact = wa("Bonjour, je veux une boutique en ligne pour mon activité.");

  return (
    <>
      <MetaPixel pixelId={SERVICE_PIXEL_ID} />
      <header className="site-head">
        <div className="wrap">
          <Link href="/" className="logo" aria-label={SERVICE_NAME}>
            <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
              <circle cx="17" cy="17" r="16" fill="#FFC72C" />
              <circle cx="17" cy="17" r="11" fill="#0F3D2E" />
              <circle cx="17" cy="17" r="6.5" fill="#D8372B" />
              <circle cx="17" cy="17" r="2.5" fill="#FFF4D6" />
            </svg>
            {SERVICE_NAME}
          </Link>
          <WaLink className="btn btn-sun btn-sm" href={contact} label="header">
            <MessageCircle className="ico" aria-hidden /> Nous écrire
          </WaLink>
        </div>
      </header>

      <section className="hero">
        <div className="wrap">
          <div className="copy">
            <h1>Vos clients choisissent. La commande arrive sur votre WhatsApp.</h1>
            <p className="lead">
              Une boutique en ligne simple pour les vendeurs du Cameroun : vos produits avec leurs prix, un panier, et un message de
              commande déjà rédigé. Prête en 48 heures, dès {formatPrice(OFFERS[0].price)}.
            </p>
            <div className="cta-row">
              <WaLink className="btn btn-sun" href={contact} label="hero">
                <MessageCircle className="ico" aria-hidden /> Je veux ma boutique
              </WaLink>
              <a className="btn btn-ghost" href="#demos">
                Voir une boutique de démo
              </a>
            </div>
            <div className="proof">
              <span>
                <Zap className="ico" aria-hidden /> En ligne en 48 h
              </span>
              <span>
                <Smartphone className="ico" aria-hidden /> Pensée pour le téléphone
              </span>
              <span>
                <ShieldCheck className="ico" aria-hidden /> Vous gardez vos paiements
              </span>
            </div>
          </div>

          <div className="hero-art" aria-hidden>
            <div className="phone">
              <div className="phone-screen">
                <div className="ph-top">
                  Chic Avenue <i>2</i>
                </div>
                <div className="ph-chips">
                  <span>Tout</span>
                  <span>Robes</span>
                  <span>Pagne</span>
                  <span>Homme</span>
                </div>
                <div className="ph-grid">
                  {(mode?.products ?? []).slice(0, 4).map((p) => (
                    <div key={p.id}>
                      <img src={p.image} alt="" />
                      <p>
                        {p.name.length > 18 ? p.name.slice(0, 17).trimEnd() + "..." : p.name}
                        <b>{formatPrice(p.price)}</b>
                      </p>
                    </div>
                  ))}
                </div>
                <div className="ph-bar">
                  <span>Voir mon panier (2)</span>
                  <span>43 000 FCFA</span>
                </div>
              </div>
            </div>
            <div className="wa-bubble">
              <strong>Nouvelle commande</strong>
              Bonjour Chic Avenue, je souhaite commander :<br />
              - 1 x Robe satin rouge<br />
              - 1 x Ensemble pagne
              <div className="tot">Total : 43 000 FCFA</div>
              Nom : Carine, Bastos
              <time>10:42</time>
            </div>
          </div>
        </div>
        <div className="wax-band" style={{ backgroundImage: "url(/patterns/wax-sun.svg)" }} aria-hidden />
      </section>

      <section className="sec" id="comment">
        <div className="wrap">
          <h2>Ce que vit votre client</h2>
          <p className="intro">Un lien dans votre publication Facebook, et il achète sans vous poser dix fois la même question.</p>
          <ol className="steps" style={{ listStyle: "none", padding: 0 }}>
            <li className="step">
              <h3>Il ouvre votre lien</h3>
              <p>Il arrive sur votre boutique : toutes vos photos, avec les prix affichés. Plus besoin de demander « c'est combien ? ».</p>
            </li>
            <li className="step">
              <h3>Il remplit son panier</h3>
              <p>Il ajoute ce qu'il veut, choisit les quantités et indique son nom et son quartier.</p>
            </li>
            <li className="step">
              <h3>Vous recevez le message</h3>
              <p>Sur votre WhatsApp, la commande est déjà écrite. Vous confirmez, vous encaissez, vous livrez.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="sec sec-mist" id="demos">
        <div className="wrap">
          <h2>Essayez une boutique, comme un client</h2>
          <p className="intro">Ouvrez-en une, ajoutez des produits au panier et envoyez la commande. Elle arrive chez nous, pour de vrai.</p>
          <div className="demos">
            {demos.map((s) => (
              <Link key={s.slug} href={`/${s.slug}`} className="demo" style={{ ["--accent" as string]: s.accent }}>
                <div className="thumbs">
                  {s.products.slice(0, 3).map((p) => (
                    <img key={p.id} src={p.image} alt="" loading="lazy" />
                  ))}
                </div>
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.tagline}</p>
                  <span className="go">
                    Ouvrir la boutique <ChevronRight className="ico" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="offres">
        <div className="wrap">
          <h2>Trois packs, un prix clair</h2>
          <p className="intro">Un seul paiement pour la création. Pas d'abonnement obligatoire, pas de commission sur vos ventes.</p>
          <div className="offers">
            {OFFERS.map((o) => (
              <div key={o.name} className={o.highlight ? "offer hl" : "offer"}>
                {o.highlight ? <span className="tag">Le plus choisi</span> : null}
                <h3>{o.name}</h3>
                <div className="price">
                  {o.price.toLocaleString("fr-FR").replace(/[  ]/g, " ")} <small>FCFA</small>
                </div>
                <ul>
                  {o.features.map((f) => (
                    <li key={f}>
                      <Check className="ico" aria-hidden />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <WaLink className="btn" href={wa(`Bonjour, je choisis le pack ${o.name} pour ma boutique.`)} label={`pack-${o.name}`}>
                  Choisir {o.name}
                </WaLink>
              </div>
            ))}
          </div>
          <div className="pay-note">
            <p>
              <strong>Paiement en deux fois :</strong> 50 % à la commande, 50 % à la livraison, par Orange Money ou MTN MoMo.
            </p>
            <p>
              <strong>Entretien :</strong> {formatPrice(MAINTENANCE_PRICE)} par mois pour ajouter des produits et changer vos prix, quand
              vous le voulez.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec-mist" id="faq">
        <div className="wrap">
          <h2>Questions fréquentes</h2>
          <div className="faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <h2>Votre boutique peut être en ligne cette semaine.</h2>
          <p>Écrivez-nous sur WhatsApp avec ce que vous vendez. On vous répond le jour même.</p>
          <div className="cta-row">
            <WaLink className="btn btn-sun" href={contact} label="final">
              <MessageCircle className="ico" aria-hidden /> Écrire sur WhatsApp
            </WaLink>
            <a className="tel" href={`tel:+${SERVICE_WHATSAPP}`}>
              <Phone className="ico" aria-hidden style={{ display: "inline", verticalAlign: "-0.15em" }} /> {SERVICE_PHONE_DISPLAY}
            </a>
          </div>
        </div>
        <div className="wax-band" style={{ backgroundImage: "url(/patterns/wax-sun.svg)" }} aria-hidden />
      </section>
      <footer className="site-foot">
        <div className="wrap">
          <span>{SERVICE_NAME}, boutiques en ligne pour vendeurs camerounais</span>
          <span>{SERVICE_PHONE_DISPLAY}</span>
        </div>
      </footer>
    </>
  );
}
