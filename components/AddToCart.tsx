"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";

export function AddToCart({ productId, inStock = true }: { productId: string; inStock?: boolean }) {
  const { add, setOpen } = useCart();
  const [qty, setQty] = useState(1);
  if (!inStock) return <button className="cta" disabled>Épuisé</button>;
  return (
    <div className="add-box">
      <div className="qty big">
        <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Moins">-</button>
        <span>{qty}</span>
        <button onClick={() => setQty(qty + 1)} aria-label="Plus">+</button>
      </div>
      <button
        className="cta"
        onClick={() => {
          add(productId, qty);
          setOpen(true);
        }}
      >
        Commander
      </button>
      <button className="ghost" onClick={() => add(productId, qty)}>
        Ajouter au panier
      </button>
    </div>
  );
}
