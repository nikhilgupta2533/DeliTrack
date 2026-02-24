import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      restaurantId: null,
      
      addItem: (item, currentRestaurantId) => {
        const state = get();
        
        if (state.restaurantId !== null && state.restaurantId !== currentRestaurantId) {
          if (window.confirm("Adding this item will clear your cart from the previous restaurant. Proceed?")) {
            set({ items: [{ ...item, quantity: 1 }], restaurantId: currentRestaurantId });
          }
          return;
        }

        const existingItem = state.items.find(i => i.id === item.id);
        
        if (existingItem) {
          set({
            items: state.items.map(i => 
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
            restaurantId: currentRestaurantId
          });
        } else {
          set({
            items: [...state.items, { ...item, quantity: 1 }],
            restaurantId: currentRestaurantId
          });
        }
      },

      removeItem: (itemId) => {
        const state = get();
        const existingItem = state.items.find(i => i.id === itemId);
        
        if (existingItem && existingItem.quantity > 1) {
          set({
            items: state.items.map(i =>
              i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
            )
          });
        } else {
          const newItems = state.items.filter(i => i.id !== itemId);
          set({
            items: newItems,
            restaurantId: newItems.length === 0 ? null : state.restaurantId
          });
        }
      },
      
      clearCart: () => set({ items: [], restaurantId: null }),

      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },
      
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      }
    }),
    {
      name: 'delitrack-cart-storage'
    }
  )
);
