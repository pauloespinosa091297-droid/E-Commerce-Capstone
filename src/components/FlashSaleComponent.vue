<template>
  <div class="flash-sale-section my-5" v-if="products.length > 0">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div class="d-flex align-items-center gap-3">
        <h2 class="fw-black text-uppercase m-0 italic">
          Flash Sale <i class="bi bi-lightning-charge-fill text-coral"></i>
        </h2>
        
        <div class="d-flex gap-2 ms-3 align-items-center">
          <div class="time-box">{{ formatNumber(timeLeft.hours) }}</div>
          <span class="colon">:</span>
          <div class="time-box">{{ formatNumber(timeLeft.minutes) }}</div>
          <span class="colon">:</span>
          <div class="time-box">{{ formatNumber(timeLeft.seconds) }}</div>
        </div>
      </div>
      <router-link to="/products" class="text-coral fw-bold text-decoration-none">
        View All <i class="bi bi-chevron-right"></i>
      </router-link>
    </div>

    <div class="row g-4">
      <div v-for="product in products.slice(0, 4)" :key="product._id" class="col-md-3">
        <div class="sale-card">
          <div class="discount-badge">-20%</div>
          
          <div class="image-container mb-3">
            <img 
              :src="product.imageLink || 'https://placehold.co/600x400?text=PD+Goods+Co'" 
              class="flash-image" 
              :alt="product.name"
              @error="(e) => e.target.src = 'https://placehold.co/600x400?text=No+Image'"
            >
          </div>

          <div class="card-content">
            <h6 class="text-truncate fw-bold mb-1">{{ product.name }}</h6>
            <div class="price-row d-flex align-items-center gap-2 mb-3">
              <span class="current-price">₱ {{ product.price.toLocaleString() }}</span>
              <span class="old-price text-muted text-decoration-line-through small">
                ₱ {{ (product.price * 1.2).toLocaleString() }}
              </span>
            </div>

            <div class="sale-progress-container mb-1">
              <div class="sale-progress-bar" style="width: 65%"></div>
            </div>
            <div class="d-flex justify-content-between align-items-center">
                <small class="text-uppercase fw-bold text-muted" style="font-size: 0.7rem;">65% SOLD</small>
                <i class="bi bi-cart-plus text-coral fs-5 cursor-pointer"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  products: {
    type: Array,
    required: true
  }
});

// Timer Logic
const timeLeft = ref({ hours: 1, minutes: 24, seconds: 55 });
let timerInterval = null;

const formatNumber = (num) => String(num).padStart(2, '0');

const startCountdown = () => {
  timerInterval = setInterval(() => {
    if (timeLeft.value.seconds > 0) {
      timeLeft.value.seconds--;
    } else {
      if (timeLeft.value.minutes > 0) {
        timeLeft.value.minutes--;
        timeLeft.value.seconds = 59;
      } else {
        if (timeLeft.value.hours > 0) {
          timeLeft.value.hours--;
          timeLeft.value.minutes = 59;
          timeLeft.value.seconds = 59;
        } else {
          clearInterval(timerInterval);
        }
      }
    }
  }, 1000);
};

onMounted(() => {
  startCountdown();
});

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval);
});
</script>

<style scoped>
.fw-black { font-weight: 900; }
.italic { font-style: italic; }
.text-coral { color: #FF5A5A; }
.cursor-pointer { cursor: pointer; }

/* Timer Styling */
.time-box { 
  background: #1a1a1b; 
  color: #FFD45A; 
  padding: 6px 10px; 
  border-radius: 6px; 
  font-weight: 800;
  min-width: 40px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}

.colon { font-weight: bold; color: #1a1a1b; font-size: 1.2rem; }

.sale-card { 
  background: #ffffff; 
  border-radius: 12px; 
  padding: 15px; 
  position: relative; 
  box-shadow: 0 4px 15px rgba(0,0,0,0.05); 
  transition: all 0.3s ease;
  height: 100%;
}

.sale-card:hover { 
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
}

.discount-badge { 
  position: absolute; 
  top: 10px; 
  left: 10px; 
  background: #FF5A5A; 
  color: white; 
  font-size: 0.75rem; 
  font-weight: bold; 
  padding: 2px 8px; 
  border-radius: 4px;
  z-index: 2;
}


.image-container { 
  background: #f8f9fa; 
  height: 180px; 
  border-radius: 8px; 
  overflow: hidden;
  display: flex; 
  align-items: center; 
  justify-content: center; 
}

.flash-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.sale-card:hover .flash-image {
  transform: scale(1.1);
}

.current-price { color: #FF5A5A; font-weight: 800; font-size: 1.1rem; }

.sale-progress-container { background: #e9ecef; height: 8px; border-radius: 10px; overflow: hidden; }

.sale-progress-bar { 
  background: linear-gradient(90deg, #FF8B5A, #FFD45A); 
  height: 100%; 
}
</style>