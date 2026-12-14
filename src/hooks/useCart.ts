"use client";

import { useMemo, useState } from "react";
import { useCartContext, type CartContextValue } from "../context/CartContext";
import type { CartItem, MenuItem } from "../types";

export default function useCart(): CartContextValue {
  const shared = useCartContext();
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

  const local = useMemo<CartContextValue>(() => {
    const items = Object.values(cart);
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
    return { items, count, subtotal, update, setNote, clear: () => setCart({}) };
  }, [cart]);

  return shared || local;
}
