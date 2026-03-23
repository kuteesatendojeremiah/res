import { create } from "zustand";
import { generateOrderNum } from "../data/menu";

export const useOrderStore = create((set, get) => ({
  // ── Orders ──────────────────────────────────────────────────────────────
  orders: [],                 // active orders visible in kitchen
  archivedOrders: [],         // orders customer confirmed received (deleted from kitchen)
  newOrderAlert: false,

  placeOrder: ({ items, total, payment, table }) => {
    const order = {
      id: generateOrderNum(),
      table,
      items,
      total,
      payment,
      status: "preparing",    // preparing | ready
      placedAt: new Date(),
    };
    set((state) => ({
      orders: [order, ...state.orders],
      newOrderAlert: true,
    }));
    setTimeout(() => set({ newOrderAlert: false }), 4000);
    return order;
  },

  // Kitchen: mark order ready/back to preparing
  setOrderStatus: (id, status) =>
    set((state) => ({
      orders: state.orders.map((o) => (o.id === id ? { ...o, status } : o)),
    })),

  // Customer confirms receipt → remove from kitchen, archive it
  confirmReceived: (id) =>
    set((state) => {
      const order = state.orders.find((o) => o.id === id);
      return {
        orders: state.orders.filter((o) => o.id !== id),
        archivedOrders: order
          ? [{ ...order, confirmedAt: new Date() }, ...state.archivedOrders]
          : state.archivedOrders,
      };
    }),

  // Kitchen manually deletes a served order (alternative path)
  removeOrder: (id) =>
    set((state) => ({
      orders: state.orders.filter((o) => o.id !== id),
    })),

  dismissAlert: () => set({ newOrderAlert: false }),
}));
