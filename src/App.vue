<template>
  <NavbarComponent />
  
  <main class="content-wrapper">
    <div class="container" v-if="!globalStore.user.isLoading">
      <router-view />
    </div>
    
    <div v-else class="text-center py-5 mt-5">
      <div class="spinner-border text-coral" role="status"></div>
      <p class="mt-2 text-muted">Loading application...</p>
    </div>
  </main>

  <FooterComponent />
</template>

<script setup>
import { onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import NavbarComponent from './components/NavbarComponent.vue';
import FooterComponent from './components/FooterComponent.vue';
import { useGlobalStore } from './stores/global';

const route = useRoute();
const globalStore = useGlobalStore();

const forceScrollReset = () => {
  document.body.classList.remove('modal-open');
  document.body.style.overflow = 'auto';
  document.body.style.paddingRight = '0';
  
  const backdrops = document.querySelectorAll('.modal-backdrop');
  backdrops.forEach(el => {
    el.style.display = 'none';
  });
};

onMounted(async () => {
  try {
   
    await globalStore.getUserDetails();
  } catch (e) {
    console.error("App startup failed, but showing UI anyway.");
  } finally {
    
    globalStore.user.isLoading = false;
    forceScrollReset();
  }
});

watch(() => route.path, () => {
  forceScrollReset();
});
</script>

<style>
:root {
  --coral: #FF5A5A;
}

body {
  overflow-y: auto !important; 
}

.text-coral { color: var(--coral) !important; }
.spinner-border.text-coral { color: var(--coral) !important; }

.content-wrapper {
  min-height: 80vh;
  padding-top: 90px;
}
</style>