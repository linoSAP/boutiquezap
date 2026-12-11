import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllShops, getShop } from "@/lib/shops";
import { formatPrice } from "@/lib/format";
import { AddToCart } from "@/components/AddToCart";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllShops().flatMap((s) => s.products.map((p) => ({ shop: s.slug, productId: p.id })));
}

type P = { params: Promise<{ shop: string; productId: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { shop: slug, productId } = await params;
  const shop = getShop(slug);
  const p = shop?.products.find((x) => x.id === productId);
  if (!shop || !p) return {};
  const title = `${p.name} - ${formatPrice(p.price, shop.currency)} | ${shop.name}`;
  return {
    title,
    description: p.description || `Commandez ${p.name} chez ${shop.name} sur WhatsApp.`,
    openGraph: { title, description: p.description, images: [p.image], type: "website" },
  };
}

export default async function ProductPage({ params }: P) {
  const { shop: slug, productId } = await params;
  const shop = getShop(slug);
  const p = shop?.products.find((x) => x.id === productId);
  if (!shop || !p) notFound();
  const others = shop.products.filter((x) => x.id !== p.id).slice(0, 4);

  return (
    <>
      <Link href={`/${shop.slug}`} className="back">
        Retour à la boutique
      </Link>
      <div className="product">
        <img src={p.image} alt={p.name} className="product-img" />
        <div className="product-info">
          <h1>{p.name}</h1>
          <div className="price big">{formatPrice(p.price, shop.currency)}</div>
          {p.description ? <p>{p.description}</p> : null}
          <AddToCart productId={p.id} inStock={p.inStock !== false} />
        </div>
      </div>
      {others.length > 0 && (
        <>
          <h2 className="sub">Autres produits</h2>
          <div className="grid">
            {others.map((o) => (
              <Link href={`/${shop.slug}/${o.id}`} className="card" key={o.id}>
                <img src={o.image} alt={o.name} loading="lazy" />
                <div className="card-body">
                  <span className="name">{o.name}</span>
                  <span className="price">{formatPrice(o.price, shop.currency)}</span>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </>
  );
}
