import { create } from "zustand";
import { ALL_ITEMS } from "../data/menu";

export const useCartStore = create((set, get) => ({
  cart: {},           // { [itemId]: quantity }
  screen: "entry",   // entry | menu | cart | payment | success
  activeCategory: "Starters",
  cartOpen: false,
  lastOrder: null,

  setScreen: (s) => set({ screen: s }),
  setCategory: (c) => set({ activeCategory: c }),
  setCartOpen: (v) => set({ cartOpen: v }),

  adjustItem: (id, delta) =>
    set((state) => {
      const cur = state.cart[id] || 0;
      const next = Math.max(0, cur + delta);
      return { cart: { ...state.cart, [id]: next } };
    }),

  clearCart: () => set({ cart: {} }),

  setLastOrder: (order) => set({ lastOrder: order }),

  // Derived helpers (computed on call)
  getCartItems: () => {
    const { cart } = get();
    return Object.entries(cart)
      .map(([id, qty]) => {
        const item = ALL_ITEMS.find((i) => i.id === Number(id));
        return item ? { ...item, qty } : null;
      })
      .filter((i) => i && i.qty > 0);
  },

  getCartCount: () => {
    const { cart } = get();
    return Object.values(cart).reduce((s, q) => s + q, 0);
  },

  getCartTotal: () => {
    const items = get().getCartItems();
    return items.reduce((s, i) => s + i.price * i.qty, 0);
  },

  getMaxPrepTime: () => {
    const items = get().getCartItems();
    return items.length ? Math.max(...items.map((i) => i.prep)) : 0;
  },
}));
