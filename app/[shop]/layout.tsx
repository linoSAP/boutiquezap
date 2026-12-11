import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllShops, getShop } from "@/lib/shops";
import { CartProvider } from "@/components/CartProvider";
import { ShopHeader } from "@/components/ShopHeader";
import { CartDrawer } from "@/components/CartDrawer";
import { MetaPixel } from "@/components/MetaPixel";
import { SERVICE_NAME } from "@/lib/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllShops().map((s) => ({ shop: s.slug }));
}

export default async function ShopLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ shop: string }>;
}) {
  const { shop: slug } = await params;
  const shop = getShop(slug);
  if (!shop) notFound();

  return (
    <div className="shop" style={{ ["--accent" as string]: shop.accent || "#15803d" }}>
      <CartProvider shop={shop}>
        <MetaPixel pixelId={shop.metaPixelId} />
        <ShopHeader />
        <main className="wrap">{children}</main>
        <footer className="foot">
          {shop.facebook ? <a href={shop.facebook} target="_blank" rel="noopener">Facebook</a> : null}
          {shop.instagram ? <a href={shop.instagram} target="_blank" rel="noopener">Instagram</a> : null}
          <span className="muted small">
            Boutique créée avec <Link href="/">{SERVICE_NAME}</Link>
          </span>
        </footer>
        <CartDrawer />
      </CartProvider>
    </div>
  );
}
