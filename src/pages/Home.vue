<template>
  <div class="container mt-5 pt-4">
    <div v-if="globalStore.user && globalStore.user.isAdmin">
      <h1 class="text-center mb-4">Admin Dashboard</h1>
      <AdminView v-if="products.length" :productsData="products" @refresh="getProducts" />
    </div>

    <div v-else>
      <BannerComponent />
      <CategoriesComponent />
      <FlashSaleComponent :products="products" />
      
      <DailyDiscover :products="products" @add-to-cart="handleAddToCart" />
      
      <div class="text-center py-5">
        <h2 class="fw-bold">Discover More</h2>
        <router-link to="/products" class="btn btn-dark rounded-pill px-5">Go to Shop</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { useGlobalStore } from '../stores/global';
import api from '../api';
import notyf from '../plugins/notyf'; 

import BannerComponent from '../components/BannerComponent.vue';
import CategoriesComponent from '../components/CategoriesComponent.vue';
import FlashSaleComponent from '../components/FlashSaleComponent.vue'; 
import DailyDiscover from '../components/DailyDiscover.vue'; 
import AdminView from '../components/AdminView.vue';

const globalStore = useGlobalStore();
const products = ref([]);

const getProducts = async () => {
  try {
    // Safety check for user object
    const isAdmin = globalStore.user?.isAdmin || false;
    const endpoint = isAdmin ? '/products/all' : '/products/active';
    
    const { data } = await api.get(endpoint);
    // Standardizing the data format
    products.value = Array.isArray(data) ? data : (data.products || []);
  } catch (err) {
    console.error("Fetch error:", err);
  }
};


const handleAddToCart = async (product) => {
  if (!globalStore.user?.token) {
    notyf.error("Please login to add items to cart");
    return;
  }
  
  try {
    await api.post('/cart/add-to-cart', {
      productId: product._id,
      quantity: 1
    });
    notyf.success(`${product.name} added to cart!`);
  } catch (err) {
    console.error("Cart error:", err);
    notyf.error("Failed to add to cart");
  }
};

onMounted(() => {
  getProducts();
});

watch(() => globalStore.user?.isAdmin, () => {
  getProducts();
});
</script>