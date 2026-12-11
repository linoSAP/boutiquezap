import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCircle, Truck, Wallet } from "lucide-react";
import { getShop } from "@/lib/shops";
import { ProductGrid } from "@/components/ProductGrid";

export async function generateMetadata({ params }: { params: Promise<{ shop: string }> }): Promise<Metadata> {
  const { shop: slug } = await params;
  const shop = getShop(slug);
  if (!shop) return {};
  const image = shop.products[0]?.image;
  return {
    title: shop.name,
    description: shop.tagline || `Commandez chez ${shop.name} directement sur WhatsApp.`,
    openGraph: { title: shop.name, description: shop.tagline, images: image ? [image] : [], type: "website" },
  };
}

export default async function ShopPage({ params }: { params: Promise<{ shop: string }> }) {
  const { shop: slug } = await params;
  const shop = getShop(slug);
  if (!shop) notFound();
  const pattern = shop.pattern || "sun";
  return (
    <>
      <section className="banner">
        <div className="wrap">
          <h1>{shop.name}</h1>
          {shop.tagline ? <p className="tag">{shop.tagline}</p> : null}
          <div className="facts">
            <span>
              <MessageCircle className="ico" aria-hidden /> Commande sur WhatsApp
            </span>
            {shop.deliveryNote ? (
              <span>
                <Truck className="ico" aria-hidden /> Livraison
              </span>
            ) : null}
            {shop.paymentNote ? (
              <span>
                <Wallet className="ico" aria-hidden /> Mobile Money
              </span>
            ) : null}
          </div>
        </div>
        <div className="wax-band" style={{ backgroundImage: `url(/patterns/wax-${pattern}.svg)` }} aria-hidden />
      </section>
      <ProductGrid products={shop.products} slug={shop.slug} currency={shop.currency} />
    </>
  );
}
