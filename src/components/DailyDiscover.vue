<template>
  <section class="daily-discover py-5">
    <div class="container">
      <div class="d-flex justify-content-between align-items-end mb-4">
        <div>
          <span class="text-uppercase small fw-bold text-coral tracking-wider">The Selection</span>
          <h2 class="fw-bold m-0 display-6">Daily Discover</h2>
        </div>
        <router-link to="/products" class="text-coral fw-bold text-decoration-none border-bottom border-coral pb-1">
          Explore All <i class="bi bi-arrow-right"></i>
        </router-link>
      </div>

      <div class="row g-4">
        <div v-for="product in products.slice(4, 8)" :key="product._id" class="col-md-3">
          <div class="discover-card h-100 d-flex flex-column">
            <div class="img-wrapper">
              <img 
                :src="product.imageLink || 'https://placehold.co/600x600?text=Product'" 
                class="img-fluid" 
                :alt="product.name"
              />
            </div>

            <div class="card-body pt-3 d-flex flex-column flex-grow-1">
              <h5 class="fw-bold mb-1 text-dark text-limit-1">{{ product.name }}</h5>
              <p class="text-muted small mb-3 text-limit-3">{{ product.description }}</p>
              
              <div class="d-flex justify-content-between align-items-center mt-auto">
                <span class="fw-bold fs-5">₱{{ product.price.toLocaleString() }}</span>
                <button 
                  @click="$emit('add-to-cart', product)"
                  class="btn-cart-circle shadow-sm"
                >
                  <i class="bi bi-cart-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center mt-5">
        <router-link to="/products" class="btn btn-outline-dark px-5 py-2 rounded-pill fw-bold btn-see-more">
          See More Items
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  products: {
    type: Array,
    required: true
  }
});
const emit = defineEmits(['add-to-cart']);
</script>

<style scoped>
.text-coral { color: #FF5A5A; }
.border-coral { border-color: #FF5A5A !important; }

.discover-card {
  background: white;
  transition: transform 0.3s ease;
}

.img-wrapper {
  overflow: hidden;
  border-radius: 1.5rem;
  background-color: #f8f9fa;
  aspect-ratio: 1 / 1;
}

.img-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.text-limit-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.text-limit-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3; 
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 3.5em; 
}

.btn-cart-circle {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  border: none;
  background: #f1f3f5;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.2s;
}

.btn-cart-circle:hover {
  background: #343a40;
  color: white;
}
</style>