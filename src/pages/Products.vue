<template>
  <div class="container mt-5 pt-5">
    <div class="row">
      <aside class="col-lg-3 mb-4">
        <div class="sticky-top" style="top: 100px;">
          <h4 class="fw-bold mb-4">Filters</h4>
          
          <div class="mb-4">
            <label class="form-label small fw-bold text-uppercase text-muted">Search</label>
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0"><i class="bi bi-search"></i></span>
              <input 
                type="text" 
                v-model="searchQuery" 
                class="form-control border-start-0 shadow-none" 
                placeholder="Find a product..."
              >
            </div>
          </div>

          <div class="mb-4">
            <label class="form-label small fw-bold text-uppercase text-muted">Categories</label>
            <div class="d-flex flex-wrap gap-2">
              <button 
                v-for="cat in categoryList" :key="cat"
                @click="selectedCategory = cat"
                type="button"
                :class="['btn btn-sm rounded-pill px-3', selectedCategory === cat ? 'btn-coral' : 'btn-outline-secondary']"
              >
                {{ cat }}
              </button>
            </div>
          </div>

          <div class="mb-4">
            <label class="form-label small fw-bold text-uppercase text-muted">Max Price: ₱{{ (maxPrice || 0).toLocaleString() }}</label>
            <input type="range" v-model="maxPrice" class="form-range custom-range" min="0" max="100000" step="500">
          </div>

          <button @click="resetFilters" class="btn btn-link text-muted p-0 small text-decoration-none">Reset Filters</button>
        </div>
      </aside>

      <main class="col-lg-9">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h1 class="h3 fw-bold mb-0">Our Collection</h1>
          <p class="text-muted small mb-0" v-if="!loading">
            {{ filterStatusText }}
          </p>
        </div>

        <div v-if="loading" class="text-center py-5">
          <div class="spinner-border text-coral"></div>
          <p class="mt-2 text-muted">Curating collection...</p>
        </div>

        <div v-else class="row g-4">
          <div 
            class="col-md-6 col-xl-4" 
            v-for="item in filteredProducts" 
            :key="item._id || item.id"
          >
            <ProductCard :product="item" />
          </div>
          
          <div v-if="filteredProducts.length === 0" class="col-12 text-center mt-5">
            <div class="p-5 border-0 rounded-4 bg-light shadow-sm">
              <i class="bi bi-search display-4 text-muted mb-3 d-block"></i>
              <p class="h5 text-muted fw-bold">No matches found!</p>
              <p class="small text-secondary">Try adjusting your filters or search keywords.</p>
            </div>
          </div>
        </div> 
      </main>
    </div>
  </div> 
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import api from '../api';
import ProductCard from '../components/ProductCard.vue';
import { useGlobalStore } from '../stores/global';

const globalStore = useGlobalStore();
const products = ref([]);
const loading = ref(true);

const searchQuery = ref('');
const selectedCategory = ref('All');
const maxPrice = ref(100000);

// Logic to generate category buttons from actual data
const categoryList = computed(() => {
  if (!products.value.length) return ['All'];
  const uniqueInDb = [...new Set(products.value.map(p => p.category).filter(Boolean))];
  return ['All', ...uniqueInDb.sort()];
});

const fetchProducts = async () => {
  try {
    loading.value = true;
    const endpoint = globalStore.user?.isAdmin ? '/products/all' : '/products/active';
    const { data } = await api.get(endpoint);
    products.value = data.products || data || [];
  } catch (err) {
    console.error("Fetch error:", err);
  } finally {
    loading.value = false;
  }
};

const filteredProducts = computed(() => {
  return products.value.filter(p => {
    const nameMatch = (p.name || '').toLowerCase().includes(searchQuery.value.toLowerCase());
    const categoryMatch = selectedCategory.value === 'All' || p.category === selectedCategory.value;
    const priceMatch = (p.price || 0) <= maxPrice.value;
    return nameMatch && categoryMatch && priceMatch;
  });
});

const filterStatusText = computed(() => {
  const count = filteredProducts.value.length;
  return count === 0 ? 'No items found' : `Showing ${count} products`;
});

const resetFilters = () => {
  searchQuery.value = '';
  selectedCategory.value = 'All';
  maxPrice.value = 100000;
};

const handleStatusUpdate = ({ id, isActive }) => {
  const index = products.value.findIndex(p => (p._id || p.id) === id);
  if (index !== -1) products.value[index].isActive = isActive;
};

onMounted(fetchProducts);
</script>

<style scoped>
.text-coral { color: #FF5A5A !important; }
.btn-coral { background-color: #FF5A5A !important; color: white !important; border: none; }
.btn-coral:hover { background-color: #e54e4e !important; }
.custom-range { accent-color: #FF5A5A; }
</style>