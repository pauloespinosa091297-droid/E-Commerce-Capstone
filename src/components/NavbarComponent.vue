<template>
  <nav :class="['navbar navbar-expand-lg fixed-top transition-all', isScrolled ? 'nav-scrolled shadow-sm' : 'nav-transparent']">
    <div class="container">
      <router-link class="navbar-brand fw-bold text-coral italic" to="/">PD Goods Co.</router-link>

      <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navContent">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navContent">
        <ul class="navbar-nav ms-auto align-items-center">
          <li class="nav-item"><router-link to="/" class="nav-link px-3">Home</router-link></li>
          <li class="nav-item"><router-link to="/products" class="nav-link px-3">Products</router-link></li>

          <li class="nav-item" v-if="globalStore.user.token && globalStore.user.isAdmin">
            <router-link to="/orders" class="nav-link px-3">Manage Orders</router-link>
          </li>

          <template v-if="globalStore.user.token && !globalStore.user.isAdmin">
            <li class="nav-item">
              <router-link to="/cart" class="nav-link position-relative px-3">Cart
                <i class="bi bi-cart3 fs-5"></i>
                <span v-if="cartCountStore.count > 0" class="badge bg-coral rounded-pill position-absolute top-0 start-100 translate-middle mt-2">
                  {{ cartCountStore.count }}
                </span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/orders" class="nav-link px-3">My Orders</router-link>
            </li>
          </template>

          <li class="nav-item ms-lg-3 position-relative" v-if="globalStore.user.token">
            <div class="dropdown">
              <div class="d-flex align-items-center gap-2 btn border-0 p-0 shadow-none dropdown-toggle-custom" @click="isDropdownOpen = !isDropdownOpen" v-click-outside="() => isDropdownOpen = false">
                <img 
                  :src="globalStore.user?.imageLink ? globalStore.user.imageLink : 'https://ui-avatars.com/api/?name=' + globalStore.user?.firstName + '&background=FF5A5A&color=fff'" 
                  class="rounded-circle border shadow-sm profile-img-nav"
                >
                <i class="bi bi-chevron-down small text-muted d-none d-lg-inline"></i>
              </div>

              <ul class="dropdown-menu dropdown-menu-end shadow border-0 mt-3 p-2 rounded-3 show" v-if="isDropdownOpen" style="display: block; position: absolute; right: 0; min-width: 180px;">
                <li><router-link class="dropdown-item rounded-2 py-2" to="/profile" @click="isDropdownOpen = false"><i class="bi bi-person-gear me-2"></i>Profile Settings</router-link></li>
                <li><hr class="dropdown-divider opacity-25"></li>
                <li><button @click="handleLogout" class="dropdown-item rounded-2 py-2 text-danger border-0 bg-transparent w-100 text-start"><i class="bi bi-box-arrow-right me-2"></i>Logout</button></li>
              </ul>
            </div>
          </li>

          <template v-else>
            <li class="nav-item ms-lg-3"><router-link to="/login" class="nav-link">Login</router-link></li>
            <li class="nav-item ms-lg-2"><router-link to="/register" class="btn btn-coral btn-sm fw-bold rounded-pill px-4">Register</router-link></li>
          </template>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'; 
import { useGlobalStore } from "../stores/global";
import { useCartCountStore } from '../stores/cartCount.js';
import { useRouter } from 'vue-router';
import notyf from '../plugins/notyf';

const globalStore = useGlobalStore();
const cartCountStore = useCartCountStore();
const router = useRouter();
const isScrolled = ref(false);
const isDropdownOpen = ref(false);

const handleScroll = () => { isScrolled.value = window.scrollY > 50; };

const handleLogout = () => {
  isDropdownOpen.value = false;
  

  localStorage.clear();
  globalStore.logout(); 
  

  cartCountStore.resetCount();
  
  notyf.success("Logged out successfully");
  

  router.push('/login');
};


watch(() => globalStore.user.token, (newToken) => {
  if (newToken && !globalStore.user.isAdmin) {
    cartCountStore.fetchCount();
  } else {
    cartCountStore.resetCount();
  }
});

const vClickOutside = {
  mounted(el, binding) {
    el.clickOutsideEvent = (event) => { if (!(el === event.target || el.contains(event.target))) binding.value(); };
    document.body.addEventListener('click', el.clickOutsideEvent);
  },
  unmounted(el) { document.body.removeEventListener('click', el.clickOutsideEvent); },
};

onMounted(() => {
  if (globalStore.user.token) globalStore.getUserDetails();
  window.addEventListener('scroll', handleScroll);
});
onUnmounted(() => { window.removeEventListener('scroll', handleScroll); });
</script>

<style scoped>
.transition-all { transition: all 0.4s ease-in-out; }
.nav-transparent { background-color: transparent !important; padding-top: 1.5rem; }
.nav-scrolled { background-color: white !important; padding-top: 0.8rem; padding-bottom: 0.8rem; }
.nav-link { color: #1a1a1b !important; font-weight: 500; transition: color 0.2s; }
.nav-link:hover { color: #FF5A5A !important; }
.text-coral { color: #FF5A5A !important; }
.bg-coral { background-color: #FF5A5A !important; color: white !important; }
.btn-coral { background-color: #FF5A5A !important; color: white !important; border: none; }
.profile-img-nav { width: 35px; height: 35px; object-fit: cover; }
.dropdown-toggle-custom { cursor: pointer; }
.italic { font-style: italic; }
.badge { font-size: 0.65rem; padding: 0.35em 0.65em; }
.router-link-exact-active { color: #FF5A5A !important; font-weight: 700; }
</style>