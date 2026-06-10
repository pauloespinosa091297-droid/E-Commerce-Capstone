<template>
  <div class="container mt-5 pt-5">
    <h1 class="mb-4 text-center fw-bold">
      {{ globalStore.user.isAdmin ? 'Manage All Orders' : 'My Orders' }}
    </h1>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-coral" role="status"></div>
      <p class="mt-2 text-muted">Fetching orders...</p>
    </div>

    <div v-else-if="orders.length === 0" class="text-center py-5 bg-light rounded shadow-sm border">
      <p class="lead mb-0 text-muted">No orders found.</p>
    </div>

    <div v-else class="table-responsive shadow-sm rounded">
      <table class="table table-hover align-middle bg-white mb-0">
        <thead class="bg-dark text-white">
          <tr>
            <th>Order ID</th>
            <th v-if="globalStore.user.isAdmin">Customer ID</th>
            <th>Date</th>
            <th>Total Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in orders" :key="order._id">
            <td class="small text-muted">{{ order._id }}</td>
            <td v-if="globalStore.user.isAdmin" class="text-muted small">{{ order.userId }}</td>
            <td>{{ new Date(order.orderedOn).toLocaleDateString() }}</td>
            <td class="fw-bold text-dark">
              ₱{{ (order.totalAmount || order.totalPrice || order.amount || 0).toLocaleString() }}
            </td>
            <td>
              <span :class="getStatusClass(order.status)" class="badge rounded-pill px-3 py-2">
                {{ order.status || 'Pending' }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useGlobalStore } from '../stores/global';
import api from '../api';

const globalStore = useGlobalStore();
const orders = ref([]);
const loading = ref(true);

const fetchOrders = async () => {
  loading.value = true;
  try {
    const endpoint = globalStore.user.isAdmin ? '/orders/all-orders' : '/orders/my-orders';
    const { data } = await api.get(endpoint);
    
    if (data.orders) {
        orders.value = data.orders;
    } else if (Array.isArray(data)) {
        orders.value = data;
    } else {
        orders.value = [];
    }
  } catch (err) {
    console.error("Order fetch error:", err);
    orders.value = [];
  } finally {
    loading.value = false;
  }
};

const getStatusClass = (status) => {
  const s = status?.toLowerCase();
  if (s === 'completed') return 'bg-success'; 
  if (s === 'pending') return 'bg-warm-orange text-white'; 
  return 'bg-secondary';
};

onMounted(fetchOrders);
</script>

<style scoped>
.text-coral { color: #FF5A5A; }
.bg-warm-orange { background-color: #FF8B5A; }
.bg-dark { background-color: #1a1a1b !important; }
</style>