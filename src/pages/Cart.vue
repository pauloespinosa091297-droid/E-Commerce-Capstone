<template>
  <div class="container mt-5 pt-5 pb-5">
    <div class="d-flex justify-content-between align-items-end mb-4">
      <div>
        <h1 class="fw-bold mb-0 display-6">Your Bag</h1>
        
        <button 
          v-if="enrichedCart.length" 
          @click="handleClearAction" 
          class="btn btn-sm mt-2 rounded-pill transition-all"
          :class="isConfirmingClear ? 'btn-danger' : 'btn-outline-danger border-0'"
        >
          <i class="bi" :class="isConfirmingClear ? 'bi-exclamation-circle me-1' : 'bi-trash3 me-1'"></i>
          {{ isConfirmingClear ? 'Click again to confirm' : 'Clear Cart' }}
        </button>
      </div>
      
      <p class="text-muted mb-1" v-if="enrichedCart.length">
        {{ enrichedCart.length }} {{ enrichedCart.length === 1 ? 'Item' : 'Items' }}
      </p>
    </div>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-coral"></div>
      <p class="mt-3 text-muted">Refreshing cart...</p>
    </div>

    <div v-else-if="!enrichedCart.length" class="text-center py-5 bg-light rounded-4 border-0">
      <div class="py-5">
        <i class="bi bi-cart3 text-muted" style="font-size: 3rem;"></i>
        <h2 class="h4 fw-bold mt-3">Your cart is empty</h2>
        <router-link to="/products" class="btn btn-coral px-5 py-2 rounded-pill fw-bold mt-3">Shop Products</router-link>
      </div>
    </div>

    <div v-else class="row g-4">
      <div class="col-lg-8">
        <div v-for="item in enrichedCart" :key="item.productId" class="card mb-3 shadow-sm border-0 rounded-4 overflow-hidden">
          <div class="card-body p-0">
            <div class="row g-0 align-items-center">
              <div class="col-4 col-md-3">
                <img :src="item.imageLink || 'https://placehold.co/400x400?text=PD+Goods'" class="img-fluid object-fit-cover" style="height: 140px; width: 100%;">
              </div>
              <div class="col-8 col-md-9 p-3 p-md-4">
                <div class="d-flex justify-content-between align-items-start">
                  <div>
                    <span class="text-uppercase small fw-bold text-muted" style="letter-spacing: 0.1em; font-size: 0.7rem;">{{ item.category }}</span>
                    <h5 class="fw-bold mb-1 mt-1">{{ item.name }}</h5>
                  </div>
                  <button @click="removeItem(item.productId)" class="btn btn-link text-danger p-0">
                    <i class="bi bi-x-lg"></i>
                  </button>
                </div>
                <div class="d-flex justify-content-between align-items-center mt-3">
                  <div class="input-group input-group-sm border rounded-pill overflow-hidden" style="width: 110px;">
                    <button class="btn btn-light border-0" @click="updateQty(item.productId, item.quantity - 1)" :disabled="item.quantity <= 1">
                      <i class="bi bi-dash"></i>
                    </button>
                    <span class="input-group-text bg-white border-0 flex-grow-1 justify-content-center fw-bold">{{ item.quantity }}</span>
                    <button class="btn btn-light border-0" @click="updateQty(item.productId, item.quantity + 1)">
                      <i class="bi bi-plus"></i>
                    </button>
                  </div>
                  <p class="fw-bold mb-0 h5 text-dark">₱{{ (item.subtotal || 0).toLocaleString() }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="card shadow-sm border-0 p-4 rounded-4 sticky-top" style="top: 100px;">
          <h4 class="fw-bold mb-4">Summary</h4>
          <div class="d-flex justify-content-between mb-4">
            <span class="h5 fw-bold">Total</span>
            <span class="h4 fw-bold text-coral">₱{{ (cart?.totalPrice || 0).toLocaleString() }}</span>
          </div>
          <button class="btn btn-coral w-100 py-3 fw-bold rounded-pill shadow-sm" data-bs-toggle="modal" data-bs-target="#paymentModal">
            Checkout
          </button>
        </div>
      </div>
    </div>

    <div class="modal fade" id="paymentModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg rounded-4">
          <div class="modal-header border-0 p-4 pb-0">
            <h5 class="modal-title fw-bold">Payment Method</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" id="closePaymentModal"></button>
          </div>
          <div class="modal-body p-4">
            <select class="form-select rounded-3 p-3 bg-light border-0" v-model="selectedPayment">
              <option value="" disabled>Choose method...</option>
              <option value="cod">Cash on Delivery</option>
              <option value="gcash">GCash</option>
              <option value="card">Credit / Debit Card</option>
            </select>
          </div>
          <div class="modal-footer border-0 p-4 pt-0">
            <button class="btn btn-coral w-100 py-3 rounded-pill fw-bold" :disabled="!selectedPayment || checkingOut" @click="handleCheckout">
              <span v-if="checkingOut" class="spinner-border spinner-border-sm me-2"></span>
              Confirm Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api.js';
import * as cartAPI from '../api/cart.js';
import { useCartCountStore } from '../stores/cartCount.js';
import { Notyf } from 'notyf';

const cartCountStore = useCartCountStore();
const router = useRouter();
const notyf = new Notyf({
  duration: 3000,
  position: { x: 'right', y: 'top' }
});

const cart = ref({ cartItems: [], totalPrice: 0 });
const products = ref([]);
const loading = ref(true);
const selectedPayment = ref('');
const checkingOut = ref(false);
const isConfirmingClear = ref(false); // To handle two-step confirmation

let updateTimer = null;
let confirmTimer = null;

const fetchData = async () => {
  try {
    const [cartRes, productRes] = await Promise.all([
      cartAPI.getCart(),
      api.get('/products/active')
    ]);
    cart.value = cartRes.data?.cart || cartRes.data || { cartItems: [], totalPrice: 0 };
    products.value = productRes.data?.products || productRes.data || [];
  } catch (err) {
    console.error("Fetch failure", err);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchData);

const enrichedCart = computed(() => {
  if (!cart.value?.cartItems) return [];
  return cart.value.cartItems.map(item => {
    const match = products.value.find(p => (p._id || p.id).toString() === item.productId.toString());
    return {
      ...item,
      name: match?.name || "Premium Item",
      category: match?.category || "PD Goods Co.",
      imageLink: match?.imageLink || ''
    };
  });
});

const updateQty = (productId, newQty) => {
  if (newQty < 1) return removeItem(productId);
  const item = cart.value.cartItems.find(i => i.productId === productId);
  if (!item) return;
  
  const unitPrice = item.subtotal / item.quantity;
  item.quantity = newQty;
  item.subtotal = unitPrice * newQty;
  cart.value.totalPrice = cart.value.cartItems.reduce((acc, i) => acc + i.subtotal, 0);

  clearTimeout(updateTimer);
  updateTimer = setTimeout(async () => {
    try {
      await api.patch('/cart/update-cart-quantity', { productId, newQuantity: newQty });
      await cartCountStore.fetchCount();
    } catch (err) {
      notyf.error("Server sync failed. Please refresh.");
    }
  }, 500); 
};

const removeItem = async (pId) => {
  try {
    // Optimistic UI update
    cart.value.cartItems = cart.value.cartItems.filter(item => item.productId !== pId);
    cart.value.totalPrice = cart.value.cartItems.reduce((acc, i) => acc + i.subtotal, 0);

    await api.patch(`/cart/${pId}/remove-from-cart`);
    await cartCountStore.fetchCount();
    notyf.success("Item removed from bag");
  } catch (err) {
    notyf.error("Failed to remove item");
    fetchData(); 
  }
};


const handleClearAction = () => {
  if (!isConfirmingClear.value) {
    isConfirmingClear.value = true;
    
  
    confirmTimer = setTimeout(() => {
      isConfirmingClear.value = false;
    }, 3000);
  } else {
    clearCart();
  }
};

const clearCart = async () => {
  try {
    clearTimeout(confirmTimer);
    isConfirmingClear.value = false;
    loading.value = true;

    await api.put('/cart/clear-cart'); 
    
    cart.value = { cartItems: [], totalPrice: 0 };
    await cartCountStore.fetchCount();
    
    notyf.success("Your bag is now empty");
  } catch (err) {
    notyf.error("Could not clear bag");
    fetchData();
  } finally {
    loading.value = false;
  }
};

const handleCheckout = async () => {
  if (checkingOut.value) return;
  checkingOut.value = true;

  try {
    const res = await api.post('/orders/checkout', { paymentMethod: selectedPayment.value });
    
    if (res.status === 201 || res.status === 200) {
      cart.value = { cartItems: [], totalPrice: 0 };
      cartCountStore.resetCount();
      
      notyf.success("Order Placed Successfully!");

      const closeBtn = document.getElementById('closePaymentModal');
      closeBtn?.click(); 

      setTimeout(() => {
        router.push('/orders');
      }, 500);
    }
  } catch (err) {
    console.error("Checkout Error:", err);
    notyf.error(err.response?.data?.message || "Checkout failed");
  } finally {
    checkingOut.value = false;
  }
};
</script>

<style scoped>
.text-coral { color: #FF5A5A !important; }
.btn-coral { background-color: #FF5A5A !important; color: white !important; border: none; }
.btn-coral:hover { background-color: #e54e4e !important; }
.object-fit-cover { object-fit: cover; }
.transition-all { transition: all 0.3s ease; }
</style>