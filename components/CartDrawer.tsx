"use client";

import { useEffect, useState } from "react";
import { Minus, Plus, Send, ShoppingBag, Truck, Wallet, X } from "lucide-react";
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

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, setOpen]);

  function send() {
    const msg = buildOrderMessage(shop, lines, { name, address, note });
    track("InitiateCheckout", { value: total, currency: "XAF", num_items: lines.length });
    window.open(whatsappLink(shop.whatsapp, msg), "_blank", "noopener");
  }

  if (!open) return null;
  return (
    <div className="overlay" onClick={() => setOpen(false)}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Panier">
        <div className="drawer-head">
          <h2>Votre panier</h2>
          <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Fermer le panier">
            <X className="ico" aria-hidden />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag className="ico" aria-hidden />
            <p>Votre panier est vide. Ajoutez un produit pour commencer.</p>
          </div>
        ) : (
          <>
            <ul className="lines">
              {lines.map(({ product, qty }) => (
                <li key={product.id}>
                  <img src={product.image} alt="" />
                  <div>
                    <div className="nm">{product.name}</div>
                    <div className="muted small">{formatPrice(product.price, cur)}</div>
                    <div className="qty">
                      <button onClick={() => setQty(product.id, qty - 1)} aria-label={`Retirer un ${product.name}`}>
                        <Minus className="ico" aria-hidden />
                      </button>
                      <span>{qty}</span>
                      <button onClick={() => setQty(product.id, qty + 1)} aria-label={`Ajouter un ${product.name}`}>
                        <Plus className="ico" aria-hidden />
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
                Quartier ou adresse de livraison
                <input value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" />
              </label>
              <label>
                Précision (taille, couleur, heure...)
                <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
              </label>
            </div>

            {shop.deliveryNote ? (
              <p className="info-line">
                <Truck className="ico" aria-hidden />
                {shop.deliveryNote}
              </p>
            ) : null}
            {shop.paymentNote ? (
              <p className="info-line">
                <Wallet className="ico" aria-hidden />
                {shop.paymentNote}
              </p>
            ) : null}

            <button className="btn btn-block" onClick={send}>
              <Send className="ico" aria-hidden />
              Envoyer ma commande sur WhatsApp
            </button>
            <button className="text-btn" onClick={clear}>
              Vider le panier
            </button>
          </>
        )}
      </aside>
    </div>
  );
}
