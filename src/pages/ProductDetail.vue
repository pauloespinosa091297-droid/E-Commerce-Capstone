<script setup>
  import { ref, onMounted, watch } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import api from '../api';
  import { useGlobalStore } from '../stores/global';
  import { useCartCountStore } from '../stores/cartCount';
  import notyf from '../plugins/notyf';

  const route = useRoute();
  const router = useRouter();

  const globalStore = useGlobalStore();
  const cartCountStore = useCartCountStore();

  const product = ref(null);
  const quantity = ref(1);

  const fetchProduct = async () => {
    try {
      const { data } = await api.get(`/products/${route.params.id}`);
      product.value = data.product || data;
    } catch (err) {
      console.error(err);
    }
  };

  const addToCart = async () => {
    if (!globalStore.user?.token) {
      notyf.error("Please log in first.");
      router.push('/login');
      return;
    }

    try {
      const subtotal = product.value.price * quantity.value;

      await api.post('/cart/add-to-cart', {
        productId: product.value._id || product.value.id,
        quantity: quantity.value,
        subtotal: subtotal
      });

    
      await cartCountStore.fetchCount();
      
  
      notyf.success(`Added ${quantity.value} item(s) to cart!`);


      setTimeout(() => {
        router.push('/products');
      }, 800);

    } catch (err) {
      console.error(err);
      notyf.error(err.response?.data?.message || "Failed to add to cart.");
    }
  };

  onMounted(fetchProduct);
  
  watch(quantity, (val) => {
    if (val < 1) quantity.value = 1;
  });
</script>

<template>
  <div class="container mt-5 pt-5" v-if="product">
    <div class="row g-4">
      <div class="col-md-6">
        <img
          :src="product.imageLink || 'https://placehold.co/600x600?text=Product+Image'"
          class="img-fluid rounded-4 shadow-sm w-100"
          style="object-fit: cover; height: 500px;"
        />
      </div>

      <div class="col-md-6">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item"><router-link to="/products">Products</router-link></li>
            <li class="breadcrumb-item active">{{ product.name }}</li>
          </ol>
        </nav>

        <h2 class="fw-bold">{{ product.name }}</h2>
        <p class="text-muted mb-4">{{ product.description }}</p>

        <p class="h3 text-coral fw-bold mb-3">
          ₱{{ (product.price || 0).toLocaleString() }}
        </p>

        <span class="badge bg-light text-dark border mb-4 px-3 py-2">
          {{ product.category || 'General' }}
        </span>

        <div class="mt-4">
          <label class="form-label fw-bold">Quantity</label>
          <div class="d-flex align-items-center gap-2">
            <button 
              class="btn btn-outline-secondary rounded-circle"
              style="width: 40px; height: 40px;"
              @click="quantity > 1 && quantity--"
            >
              <i class="bi bi-dash"></i>
            </button>

            <input
              type="number"
              v-model.number="quantity"
              min="1"
              class="form-control text-center fw-bold border-0 bg-light"
              style="width: 70px;"
              readonly
            />

            <button 
              class="btn btn-outline-secondary rounded-circle"
              style="width: 40px; height: 40px;"
              @click="quantity++"
            >
              <i class="bi bi-plus"></i>
            </button>
          </div>
        </div>

        <div class="mt-5">
          <button 
            class="btn btn-coral px-5 py-3 rounded-pill fw-bold shadow-sm w-100 w-md-auto" 
            @click="addToCart" 
            :disabled="globalStore.user.isAdmin === true"
          >
            <i class="bi bi-cart-plus me-2"></i>
            Add to Cart
          </button>
          <p v-if="globalStore.user.isAdmin" class="text-danger small mt-2">
            Admin accounts cannot purchase items.
          </p>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="text-center py-5">
    <div class="spinner-border text-coral"></div>
    <p class="mt-3 text-muted">Loading product details...</p>
  </div>
</template>

<style scoped>
  .text-coral { color: #FF5A5A; }
  .btn-coral { background: #FF5A5A; color: white; border: none; }
  .btn-coral:hover { background: #e54e4e; transform: translateY(-2px); transition: all 0.2s; }
  .btn-coral:disabled { background: #cccccc; cursor: not-allowed; transform: none; }
  .breadcrumb-item a { color: #FF5A5A; text-decoration: none; }
</style>