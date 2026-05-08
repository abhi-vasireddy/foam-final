import { create } from "zustand";
import type { Product } from "./products";

export type CartItem = {
  uid: string;
  product: Product;
  color: string;
  density: number;
  thickness: number;
  size: string;
  quantity: number;
  unitPrice: number;
};

type CartState = {
  items: CartItem[];
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (item: Omit<CartItem, "uid">) => void;
  remove: (uid: string) => void;
  update: (uid: string, qty: number) => void;
  clear: () => void;
  subtotal: () => number;
  count: () => number;
};

export const useCart = create<CartState>((set, get) => ({
  items: [],
  open: false,
  setOpen: (v) => set({ open: v }),
  add: (item) => set((s) => ({
    items: [...s.items, { ...item, uid: crypto.randomUUID() }],
    open: true,
  })),
  remove: (uid) => set((s) => ({ items: s.items.filter((i) => i.uid !== uid) })),
  update: (uid, qty) => set((s) => ({
    items: s.items.map((i) => (i.uid === uid ? { ...i, quantity: Math.max(1, qty) } : i)),
  })),
  clear: () => set({ items: [] }),
  subtotal: () => get().items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),
  count: () => get().items.reduce((s, i) => s + i.quantity, 0),
}));
