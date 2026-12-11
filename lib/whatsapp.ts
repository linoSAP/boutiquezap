import type { Product, Shop } from "./types";
import { formatPrice } from "./format";

export type CartLine = { product: Product; qty: number };

export function buildOrderMessage(
  shop: Pick<Shop, "name" | "currency">,
  lines: CartLine[],
  customer: { name: string; address: string; note: string }
) {
  const cur = shop.currency || "FCFA";
  const total = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const rows = lines.map(
    (l) => `- ${l.qty} x ${l.product.name} (${formatPrice(l.product.price, cur)}) = ${formatPrice(l.product.price * l.qty, cur)}`
  );
  const parts = [
    `Bonjour ${shop.name}, je souhaite commander :`,
    ...rows,
    `Total : ${formatPrice(total, cur)}`,
    "",
    `Nom : ${customer.name || "-"}`,
    `Quartier / adresse : ${customer.address || "-"}`,
  ];
  if (customer.note.trim()) parts.push(`Note : ${customer.note.trim()}`);
  parts.push("", "(Commande passée depuis votre boutique en ligne)");
  return parts.join("\n");
}

export function whatsappLink(number: string, message: string) {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
