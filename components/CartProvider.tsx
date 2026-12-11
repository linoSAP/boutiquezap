"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Shop } from "@/lib/types";
import type { CartLine } from "@/lib/whatsapp";
import { track } from "./MetaPixel";

type Ctx = {
  shop: Shop;
  lines: CartLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (productId: string, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
};

const CartCtx = createContext<Ctx | null>(null);

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart hors CartProvider");
  return c;
}

export function CartProvider({ shop, children }: { shop: Shop; children: React.ReactNode }) {
  const key = `cart:${shop.slug}`;
  const [items, setItems] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, [key]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch {}
  }, [items, key, ready]);

  const add = useCallback(
    (productId: string, qty = 1) => {
      setItems((prev) => ({ ...prev, [productId]: (prev[productId] || 0) + qty }));
      const p = shop.products.find((x) => x.id === productId);
      if (p) track("AddToCart", { content_name: p.name, value: p.price * qty, currency: "XAF" });
    },
    [shop.products]
  );

  const setQty = useCallback((productId: string, qty: number) => {
    setItems((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[productId];
      else next[productId] = qty;
      return next;
    });
  }, []);

  const clear = useCallback(() => setItems({}), []);

  const lines: CartLine[] = useMemo(
    () =>
      Object.entries(items)
        .map(([id, qty]) => ({ product: shop.products.find((p) => p.id === id)!, qty }))
        .filter((l) => l.product),
    [items, shop.products]
  );
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.qty * l.product.price, 0);

  return (
    <CartCtx.Provider value={{ shop, lines, count, total, open, setOpen, add, setQty, clear }}>
      {children}
    </CartCtx.Provider>
  );
}
