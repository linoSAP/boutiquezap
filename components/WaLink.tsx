"use client";

import { track } from "./MetaPixel";

// Lien WhatsApp de la page de vente : compte un "Lead" dans le pixel Meta quand le visiteur clique.
export function WaLink({ href, className, label, children }: { href: string; className?: string; label: string; children: React.ReactNode }) {
  return (
    <a href={href} className={className} onClick={() => track("Lead", { content_name: label })}>
      {children}
    </a>
  );
}
