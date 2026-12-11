"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export function ShopHeader() {
  const { shop, count, setOpen } = useCart();
  return (
    <header className="shop-header">
      <Link href={`/${shop.slug}`} className="brand">
        {shop.logo ? <img src={shop.logo} alt="" className="logo" /> : null}
        <span>{shop.name}</span>
      </Link>
      <button className="cart-btn" onClick={() => setOpen(true)} aria-label="Ouvrir le panier">
        Panier
        {count > 0 ? <span className="badge">{count}</span> : null}
      </button>
    </header>
  );
}
