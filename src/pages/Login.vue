<template>
  <div class="container mt-5 pt-5">
    <div class="row justify-content-center">
      <div class="col-md-5">
        <div class="card shadow border-0 p-4">
          <h2 class="text-center fw-bold mb-4">Login</h2>
          <form @submit.prevent="handleLogin">
            <div class="mb-3">
              <label class="form-label text-muted">Email Address</label>
              <input 
                type="email" 
                v-model="formData.email" 
                class="form-control" 
                placeholder="email@example.com" 
                required
              >
            </div>
            <div class="mb-4">
              <label class="form-label text-muted">Password</label>
              <input 
                type="password" 
                v-model="formData.password" 
                class="form-control" 
                placeholder="Enter your password" 
                required
              >
            </div>
            <button 
              type="submit" 
              class="btn btn-coral w-100 py-2 fw-bold" 
              :disabled="loading"
            >
              <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
              Login
            </button>
          </form>
          <div class="mt-3 text-center">
            <p class="small text-muted">
              Don't have an account? 
              <router-link to="/register" class="text-coral fw-bold">Register here</router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { useGlobalStore } from '../stores/global';
import notyf from '../plugins/notyf'; 
import api from '../api';

const router = useRouter();
const globalStore = useGlobalStore();
const loading = ref(false);
const formData = reactive({ email: '', password: '' });

const handleLogin = async () => {
  loading.value = true;
  try {
    const res = await api.post('/users/login', formData);
    const token = res.data.access || res.data.token;

    localStorage.setItem('token', token);

    globalStore.user.token = token;

    await globalStore.getUserDetails();

    notyf.success("Login Successful!");

    if (globalStore.user.isAdmin) {
      router.push('/orders'); 
    } else {
      router.push('/products'); 
    }
  } catch (err) {
    notyf.error(err.response?.data?.message || "Invalid Email or Password");
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.btn-coral { background-color: #FF5A5A; color: white; border: none; transition: opacity 0.2s; }
.btn-coral:hover { background-color: #e54e4e; color: white; }
.text-coral { color: #FF5A5A; }
</style>