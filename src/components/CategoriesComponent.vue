<template>
  <div class="category-wrapper my-5">
    <div class="container">
      <div v-if="categories && categories.length" class="category-card shadow-sm p-4 d-flex justify-content-around align-items-center">
        <div v-for="cat in categories" :key="cat.name" class="category-item text-center">
          <div class="icon-circle mb-2">
            <i :class="['bi', cat.icon]"></i>
          </div>
          <span class="category-label fw-bold">{{ cat.name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const categories = [
  { name: 'Audio', icon: 'bi-headphones' },
  { name: 'Visual', icon: 'bi-camera-reels' },
  { name: 'Accessories', icon: 'bi-keyboard' },
  { name: 'Workstation', icon: 'bi-display' },
  { name: 'Vouchers', icon: 'bi-ticket-perforated' },
  { name: 'Hot Deals', icon: 'bi-fire' }
];
</script>

<style scoped>
.category-card { background: #ffffff; border-radius: 15px; }
.icon-circle {
  width: 60px; height: 60px;
  background-color: #f8f9fa;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.5rem; color: #ff4d00;
  transition: all 0.3s ease; cursor: pointer;
}
.icon-circle:hover { background-color: #ff4d00; color: #ffffff; transform: translateY(-5px); }
.category-label { font-size: 0.9rem; color: #1a1a1b; display: block; }
.category-item { flex: 1; }
</style>