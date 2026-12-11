import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_URL, SERVICE_NAME } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SERVICE_NAME,
  description: "Votre boutique en ligne avec commande WhatsApp, prête en 48h.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
