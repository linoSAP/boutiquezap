"use client";

import { useState } from "react";
import { Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";

export function AddToCart({ productId, inStock = true }: { productId: string; inStock?: boolean }) {
  const { add, setOpen } = useCart();
  const [qty, setQty] = useState(1);
  const [done, setDone] = useState(false);

  if (!inStock)
    return (
      <div className="buy">
        <button className="btn btn-block" disabled>
          Produit épuisé
        </button>
      </div>
    );

  return (
    <div className="buy">
      <div className="qty">
        <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Moins">
          <Minus className="ico" aria-hidden />
        </button>
        <span aria-live="polite">{qty}</span>
        <button onClick={() => setQty(qty + 1)} aria-label="Plus">
          <Plus className="ico" aria-hidden />
        </button>
      </div>
      <button
        className={done ? "btn btn-add done" : "btn btn-add"}
        aria-label="Ajouter au panier"
        title="Ajouter au panier"
        onClick={() => {
          add(productId, qty);
          setDone(true);
          setTimeout(() => setDone(false), 1400);
        }}
      >
        {done ? <Check className="ico" aria-hidden /> : <ShoppingBag className="ico" aria-hidden />}
      </button>
      <button
        className="btn"
        onClick={() => {
          add(productId, qty);
          setOpen(true);
        }}
      >
        Commander
      </button>
    </div>
  );
}
