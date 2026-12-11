"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import { formatPrice } from "@/lib/format";
import { buildOrderMessage, whatsappLink } from "@/lib/whatsapp";
import { track } from "./MetaPixel";

export function CartDrawer() {
  const { shop, lines, total, open, setOpen, setQty, clear } = useCart();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const cur = shop.currency || "FCFA";

  function send() {
    const msg = buildOrderMessage(shop, lines, { name, address, note });
    track("InitiateCheckout", { value: total, currency: "XAF", num_items: lines.length });
    window.open(whatsappLink(shop.whatsapp, msg), "_blank", "noopener");
  }

  if (!open) return null;
  return (
    <div className="overlay" onClick={() => setOpen(false)}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Panier">
        <div className="drawer-head">
          <h2>Votre panier</h2>
          <button className="link" onClick={() => setOpen(false)}>
            Fermer
          </button>
        </div>

        {lines.length === 0 ? (
          <p className="muted">Votre panier est vide.</p>
        ) : (
          <>
            <ul className="lines">
              {lines.map(({ product, qty }) => (
                <li key={product.id}>
                  <img src={product.image} alt="" />
                  <div className="grow">
                    <strong>{product.name}</strong>
                    <div className="muted">{formatPrice(product.price, cur)}</div>
                    <div className="qty">
                      <button onClick={() => setQty(product.id, qty - 1)} aria-label="Moins">
                        -
                      </button>
                      <span>{qty}</span>
                      <button onClick={() => setQty(product.id, qty + 1)} aria-label="Plus">
                        +
                      </button>
                    </div>
                  </div>
                  <div className="line-total">{formatPrice(product.price * qty, cur)}</div>
                </li>
              ))}
            </ul>

            <div className="total">
              <span>Total</span>
              <strong>{formatPrice(total, cur)}</strong>
            </div>

            <div className="form">
              <label>
                Votre nom
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              </label>
              <label>
                Quartier / adresse de livraison
                <input value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" />
              </label>
              <label>
                Précision (taille, couleur, heure...)
                <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
              </label>
            </div>

            {shop.deliveryNote ? <p className="muted small">{shop.deliveryNote}</p> : null}
            {shop.paymentNote ? <p className="muted small">Paiement : {shop.paymentNote}</p> : null}

            <button className="cta" onClick={send}>
              Envoyer ma commande sur WhatsApp
            </button>
            <button className="link center" onClick={clear}>
              Vider le panier
            </button>
          </>
        )}
      </aside>
    </div>
  );
}
