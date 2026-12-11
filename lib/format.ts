export function formatPrice(n: number, currency = "FCFA") {
  return `${n.toLocaleString("fr-FR").replace(/[  ]/g, " ")} ${currency}`;
}
