import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
  return (
    <>
      <section className="hero">
        <h1>{shop.name}</h1>
        {shop.tagline ? <p className="muted">{shop.tagline}</p> : null}
        {shop.demo ? <p className="demo-tag">Boutique de démonstration</p> : null}
      </section>
      <ProductGrid products={shop.products} slug={shop.slug} currency={shop.currency} />
    </>
  );
}
