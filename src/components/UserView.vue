<template>
  <div class="row">
    <div 
      class="col-12 col-md-4 mb-4" 
      v-for="item in activeProducts" 
      :key="item._id"
    >
      <ProductCard :product="item" />
    </div>
    
    <div v-if="activeProducts.length === 0" class="col-12 text-center mt-5">
      <p class="alert alert-info">No products available for purchase/Must be logged in to view available Products.</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import ProductCard from './ProductCard.vue'; 

const props = defineProps({
  productsData: Array
});


const activeProducts = computed(() => {
  return props.productsData.filter(p => p.isActive);
});
</script>