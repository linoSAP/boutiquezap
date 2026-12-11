"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";

export function ShopHeader() {
  const { shop, count, setOpen } = useCart();
  return (
    <header className="shop-header">
      <div className="wrap">
        <Link href={`/${shop.slug}`} className="shop-brand">
          {shop.logo ? <img src={shop.logo} alt="" className="mono" /> : <span className="mono" aria-hidden>{shop.name.charAt(0)}</span>}
          <span className="n">{shop.name}</span>
        </Link>
        <button className="cart-btn" onClick={() => setOpen(true)} aria-label={`Ouvrir le panier, ${count} article${count > 1 ? "s" : ""}`}>
          <ShoppingBag className="ico" aria-hidden />
          <span>Panier</span>
          {count > 0 ? <span className="badge">{count}</span> : null}
        </button>
      </div>
    </header>
  );
}
