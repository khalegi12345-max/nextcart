import { create } from "zustand";

interface UIState {
  isCartOpen: boolean;
  cartBounce: boolean;
  openCart: () => void;
  closeCart: () => void;
  triggerCartBounce: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isCartOpen: false,
  cartBounce: false,

  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),

  triggerCartBounce: () => {
    set({ cartBounce: true });
    setTimeout(() => set({ cartBounce: false }), 400);
  },
}));