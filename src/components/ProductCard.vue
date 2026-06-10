<template>
  <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
    <img 
    :src="product.imageLink" 
    class="card-img-top" 
    :alt="product.name" 
    style="height: 200px; object-fit: cover;"
    @error="(e) => e.target.src = 'https://placehold.co/600x400?text=No+Image'"
    >
    
    <div class="card-body p-4">
      <div class="mb-2">
        <span class="badge bg-light text-muted fw-normal rounded-pill px-3">
          {{ product.category || 'General' }}
        </span>
      </div>

      <h5 class="card-title fw-bold">{{ product.name }}</h5>
      <p class="card-text text-muted small text-truncate-2">{{ product.description }}</p>
    </div>
    <div class="d-flex justify-content-between align-items-center m-4">
      <span class="h5 fw-bold text-coral mb-0">
        ₱{{ (product.price || 0).toLocaleString() }}
      </span>

      <button
      class="btn btn-outline-secondary btn-sm rounded-pill"
      @click.stop="goToDetails"
      >
      Details
    </button>
  </div>
</div>
</template>

<script setup>
  import { useGlobalStore } from '../stores/global';
  import { useCartCountStore } from '../stores/cartCount';
  import { useRouter } from 'vue-router';
  import api from '../api';
  import notyf from '../plugins/notyf';

  const props = defineProps({
    product: { type: Object, required: true }
  });

  const globalStore = useGlobalStore();
  const cartCountStore = useCartCountStore();
  const router = useRouter();

  const goToDetails = () => {
    router.push(`/products/${props.product._id || props.product.id}`);
  };

</script>

<style scoped>
  .text-coral { color: #FF5A5A; }
  .btn-coral { 
    background-color: #FF5A5A; 
    color: white; 
    border: none; 
    transition: all 0.2s ease-in-out; 
  }
  .btn-coral:hover { 
    background-color: #e54e4e; 
    transform: scale(1.1); 
    color: white;
  }
  .text-truncate-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;  
    overflow: hidden;
  }
</style>