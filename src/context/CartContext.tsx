"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { CartItem, MenuItem } from "../types";

export interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  update: (item: MenuItem, delta: number) => void;
  setNote: (id: number, note: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Record<number, CartItem>>({});

  const update = (item: MenuItem, delta: number) =>
    setCart((current) => {
      const next = Math.max(0, (current[item.id]?.qty || 0) + delta);
      if (!next) {
        const copy = { ...current };
        delete copy[item.id];
        return copy;
      }
      return { ...current, [item.id]: { ...item, qty: next, note: current[item.id]?.note || "" } };
    });

  const setNote = (id: number, note: string) =>
    setCart((c) => (c[id] ? { ...c, [id]: { ...c[id], note } } : c));

  const clear = () => setCart({});

  const value = useMemo<CartContextValue>(() => {
    const items = Object.values(cart);
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
    return { items, count, subtotal, update, setNote, clear };
  }, [cart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext(): CartContextValue | null {
  return useContext(CartContext);
}
