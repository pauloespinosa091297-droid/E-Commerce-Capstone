<template>
  <div class="banner-section mb-5">
    <div class="row g-3">
      <div class="col-lg-8">
        <div class="main-card p-5 mt-3 text-white position-relative d-flex flex-column justify-content-center">
          <span class="badge rounded-pill mb-3">LIMITED TIME</span>
          <h1 class="display-3 fw-black mb-1">PAYDAY SALE</h1>
          <p class="h4 mb-4">Up to 60% OFF on Audio & Visual Essentials</p>
          <div class="d-flex align-items-center gap-3">
            <router-link to="/products" class="btn btn-light btn-lg text-danger fw-bold px-4">
              Shop now!
            </router-link>
            <span class="timer h5 mb-0 font-monospace">
              Ends in {{ timeLeft }}
            </span>
          </div>
          <i class="bi bi-lightning-fill decorative-icon"></i>
        </div>
      </div>

      <div class="col-lg-4 d-flex flex-column gap-3 pt-3">
        <div class="side-card bg-dark text-white p-4 flex-grow-1 position-relative">
          <h3>New <br> Arrivals</h3>
          <p class="text-secondary">Explore the 2026 Collection</p>
          <div class="arrow-btn position-absolute bottom-0 end-0 m-3">
            <i class="bi bi-arrow-right-short"></i>
          </div>
        </div>
        <div class="side-card bg-light-grey p-4 flex-grow-1 position-relative">
          <h3>Exclusive <br> Offers</h3>
          <p class="text-muted">For PD Goods Co. Members Only</p>
          <div class="star-btn position-absolute bottom-0 end-0 m-3 text-orange">
             <i class="bi bi-star-fill"></i>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const timeLeft = ref("00:00:00");
let timerInterval = null;

const saleEndDate = new Date(2026, 3, 30, 23, 59, 59).getTime();

const updateTimer = () => {
  const now = new Date().getTime();
  const distance = saleEndDate - now;

  if (distance < 0) {
    timeLeft.value = "SALE EXPIRED";
    clearInterval(timerInterval);
    return;
  }

 
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);


  const dDisplay = days > 0 ? `${days}d ` : "";
  const hDisplay = String(hours).padStart(2, '0');
  const mDisplay = String(minutes).padStart(2, '0');
  const sDisplay = String(seconds).padStart(2, '0');

  timeLeft.value = `${dDisplay}${hDisplay}:${mDisplay}:${sDisplay}`;
};

onMounted(() => {
  updateTimer(); 
  timerInterval = setInterval(updateTimer, 1000); 
});

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval);
});
</script>

<style scoped>
.main-card {
  background: linear-gradient(135deg, #FF5A5A 0%, #ff4d00 100%);
  border-radius: 12px;
  min-height: 400px;
  overflow: hidden;
}

.badge {
  background-color: rgba(255, 255, 255, 0.2);
  width: fit-content;
  letter-spacing: 1px;
}

.fw-black { font-weight: 900; }

.side-card {
  border-radius: 12px;
  min-height: 190px;
}

.bg-light-grey { background-color: #e9ecef; }

.decorative-icon {
  position: absolute;
  right: 10%;
  top: 10%;
  font-size: 8rem;
  opacity: 0.1;
  transform: rotate(15deg);
}

.arrow-btn, .star-btn {
  background: #ff5f40;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
}

.font-monospace {
  font-family: 'Courier New', Courier, monospace;
}
</style>