import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllShops, getShop } from "@/lib/shops";
import { formatPrice } from "@/lib/format";
import { ArrowLeft, MessageCircle, Truck, Wallet } from "lucide-react";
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
    <div className="wrap">
      <Link href={`/${shop.slug}`} className="crumb">
        <ArrowLeft className="ico" aria-hidden /> Toute la boutique
      </Link>
      <div className="product">
        <div className="photo">
          <img src={p.image} alt={p.name} />
        </div>
        <div>
          <h1>{p.name}</h1>
          <div className="price">{formatPrice(p.price, shop.currency)}</div>
          {p.description ? <p className="desc">{p.description}</p> : null}
          <div className="notes">
            {shop.deliveryNote ? (
              <div>
                <Truck className="ico" aria-hidden /> {shop.deliveryNote}
              </div>
            ) : null}
            {shop.paymentNote ? (
              <div>
                <Wallet className="ico" aria-hidden /> {shop.paymentNote}
              </div>
            ) : null}
            <div>
              <MessageCircle className="ico" aria-hidden /> Votre commande est confirmée avec le vendeur sur WhatsApp.
            </div>
          </div>
          <AddToCart productId={p.id} inStock={p.inStock !== false} />
        </div>
      </div>
      {others.length > 0 && (
        <>
          <h2 className="sub">Dans la même boutique</h2>
          <div className="grid">
            {others.map((o) => (
              <article className="card" key={o.id}>
                <Link href={`/${shop.slug}/${o.id}`} className="pic" aria-label={o.name}>
                  <img src={o.image} alt={o.name} loading="lazy" />
                </Link>
                <div className="info">
                  <Link href={`/${shop.slug}/${o.id}`} className="name">
                    {o.name}
                  </Link>
                  <div className="price">{formatPrice(o.price, shop.currency)}</div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
