import { defineStore } from 'pinia';
import api from '../api.js';
import { useGlobalStore } from './global.js';

export const useCartCountStore = defineStore('cartCount', {
  state: () => ({
    count: 0
  }),
  actions: {
    async fetchCount() {
      try {
        const { data } = await api.get('/cart/get-cart');
    
        const cartData = data.cart || data;
        const items = cartData.cartItems || cartData.products || [];
        this.count = items.length;
      } catch (err) {
        console.error("Cart count fetch failed:", err);
        this.count = 0;
      }
    },
    resetCount() {
      this.count = 0;
    }
  }
});