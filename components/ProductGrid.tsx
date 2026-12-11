"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, Plus, Search, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { useCart } from "./CartProvider";

export function ProductGrid({ products, slug, currency }: { products: Product[]; slug: string; currency?: string }) {
  const { add, count, total, setOpen } = useCart();
  const [cat, setCat] = useState("Tout");
  const [q, setQ] = useState("");
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const cats = useMemo(() => {
    const set = new Set(products.map((p) => p.category).filter(Boolean) as string[]);
    return set.size > 1 ? ["Tout", ...set] : [];
  }, [products]);

  const shown = products.filter(
    (p) => (cat === "Tout" || p.category === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase())
  );

  return (
    <>
      <div className="toolbar">
        <div className="wrap">
          <label className="search">
            <span className="sr">Rechercher un produit</span>
            <Search className="ico" aria-hidden />
            <input type="search" placeholder="Rechercher un produit" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          {cats.length > 0 && (
            <div className="chips" role="group" aria-label="Catégories">
              {cats.map((c) => (
                <button key={c} className="chip" aria-pressed={c === cat} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="wrap">
        <div className="grid">
          {shown.map((p) => (
            <article className="card" key={p.id}>
              <Link href={`/${slug}/${p.id}`} className="pic" aria-label={p.name}>
                <img src={p.image} alt={p.name} loading="lazy" />
                {p.inStock === false ? <span className="soldout">Épuisé</span> : null}
              </Link>
              <div className="info">
                <Link href={`/${slug}/${p.id}`} className="name">
                  {p.name}
                </Link>
                <div className="price">{formatPrice(p.price, currency)}</div>
                {p.inStock === false ? (
                  <button className="add" disabled>
                    Épuisé
                  </button>
                ) : (
                  <button
                    className={justAdded === p.id ? "add done" : "add"}
                    onClick={() => {
                      add(p.id);
                      setJustAdded(p.id);
                      setTimeout(() => setJustAdded(null), 1200);
                    }}
                  >
                    {justAdded === p.id ? <Check className="ico" aria-hidden /> : <Plus className="ico" aria-hidden />}
                    {justAdded === p.id ? "Ajouté" : "Ajouter"}
                  </button>
                )}
              </div>
            </article>
          ))}
          {shown.length === 0 && <p className="empty">Aucun produit ne correspond à votre recherche.</p>}
        </div>
      </div>

      {count > 0 && (
        <div className="cart-bar">
          <button onClick={() => setOpen(true)}>
            <span className="l">
              <ShoppingBag className="ico" aria-hidden />
              Voir mon panier ({count})
            </span>
            <span>{formatPrice(total, currency)}</span>
          </button>
        </div>
      )}
    </>
  );
}
