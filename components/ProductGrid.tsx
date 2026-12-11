"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { useCart } from "./CartProvider";

export function ProductGrid({ products, slug, currency }: { products: Product[]; slug: string; currency?: string }) {
  const { add } = useCart();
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
      <input className="search" placeholder="Rechercher un produit" value={q} onChange={(e) => setQ(e.target.value)} />
      {cats.length > 0 && (
        <div className="chips">
          {cats.map((c) => (
            <button key={c} className={c === cat ? "chip on" : "chip"} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="grid">
        {shown.map((p) => (
          <div className="card" key={p.id}>
            <Link href={`/${slug}/${p.id}`}>
              <img src={p.image} alt={p.name} loading="lazy" />
            </Link>
            <div className="card-body">
              <Link href={`/${slug}/${p.id}`} className="name">
                {p.name}
              </Link>
              <div className="price">{formatPrice(p.price, currency)}</div>
              {p.inStock === false ? (
                <button className="mini" disabled>
                  Épuisé
                </button>
              ) : (
                <button
                  className="mini"
                  onClick={() => {
                    add(p.id);
                    setJustAdded(p.id);
                    setTimeout(() => setJustAdded(null), 1200);
                  }}
                >
                  {justAdded === p.id ? "Ajouté" : "Ajouter"}
                </button>
              )}
            </div>
          </div>
        ))}
        {shown.length === 0 && <p className="muted">Aucun produit trouvé.</p>}
      </div>
    </>
  );
}
