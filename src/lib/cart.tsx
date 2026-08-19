import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "./catalog";

export type CartVariant = {
  setting?: string; // "Loose Gemstone" | "Ring" | "Pendant"
  metal?: string; // "22K Gold" | "Silver 92.5" | "Panchdhatu"
  ringSize?: string;
  metalCost?: number;
};

export type CartItem = {
  id: string; // unique per product + variant
  productId: string;
  title: string;
  image: string;
  price: number | null; // total unit price (gem + metal)
  categorySlug: string;
  qty: number;
  variant?: CartVariant;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (
    p: Product,
    categorySlug: string,
    qty?: number,
    variant?: CartVariant,
    unitPrice?: number,
  ) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "sdr_cart_v2";

function variantKey(v?: CartVariant): string {
  if (!v) return "";
  return `${v.setting ?? ""}|${v.metal ?? ""}|${v.ringSize ?? ""}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, hydrated]);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const subtotal = items.reduce((s, i) => s + (i.price ?? 0) * i.qty, 0);
    return {
      items,
      count,
      subtotal,
      add: (p, categorySlug, qty = 1, variant, unitPrice) =>
        setItems((prev) => {
          const lineId = variant ? `${p.id}::${variantKey(variant)}` : p.id;
          const idx = prev.findIndex((i) => i.id === lineId);
          if (idx >= 0) {
            const next = [...prev];
            next[idx] = { ...next[idx], qty: next[idx].qty + qty };
            return next;
          }
          return [
            ...prev,
            {
              id: lineId,
              productId: p.id,
              title: p.title,
              image: p.image,
              price: unitPrice ?? p.price,
              categorySlug,
              qty,
              variant,
            },
          ];
        }),
      remove: (id) => setItems((prev) => prev.filter((i) => i.id !== id)),
      setQty: (id, qty) =>
        setItems((prev) =>
          qty <= 0
            ? prev.filter((i) => i.id !== id)
            : prev.map((i) => (i.id === id ? { ...i, qty } : i)),
        ),
      clear: () => setItems([]),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
