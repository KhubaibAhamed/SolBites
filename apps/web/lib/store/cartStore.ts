import { create } from "zustand";
import type { FulfillmentType } from "@/components/checkout/FulfillmentToggle";

export interface CartItem {
  menuItemId: string;
  chefId: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  fulfillmentType: FulfillmentType;
  addItem: (chefId: string, menuItemId: string, name: string, price: number) => void;
  removeItem: (menuItemId: string) => void;
  setFulfillmentType: (type: FulfillmentType) => void;
  clear: () => void;
}

// Client-only state (cart contents, fulfillment choice) — kept in Zustand rather than
// server state, since it doesn't exist on the backend until checkout is submitted.
export const useCartStore = create<CartState>((set) => ({
  items: [],
  fulfillmentType: "SELF_PICKUP",

  addItem: (chefId, menuItemId, name, price) =>
    set((state) => {
      const existing = state.items.find((i) => i.menuItemId === menuItemId);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.menuItemId === menuItemId ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return {
        items: [...state.items, { menuItemId, chefId, name, price, quantity: 1 }],
      };
    }),

  removeItem: (menuItemId) =>
    set((state) => ({ items: state.items.filter((i) => i.menuItemId !== menuItemId) })),

  setFulfillmentType: (type) => set({ fulfillmentType: type }),

  clear: () => set({ items: [] }),
}));
