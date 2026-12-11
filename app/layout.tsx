import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SITE_URL, SERVICE_NAME } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SERVICE_NAME} : votre boutique en ligne avec commande WhatsApp`,
  description: "Une boutique en ligne simple pour les vendeurs du Cameroun. Vos clients choisissent, la commande arrive sur votre WhatsApp.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0f3d2e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
