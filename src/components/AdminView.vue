<template>
  <div class="card shadow-sm p-4">
    <div class="d-flex justify-content-end mb-4">
      <button class="btn btn-success" data-bs-toggle="modal" data-bs-target="#addProductModal">
        + Add New Product
      </button>
    </div>

    <div class="table-responsive">
      <table class="table table-hover align-middle">
        <thead class="table-dark">
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Status</th>
            <th class="text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in productsData" :key="product._id">
            <td class="fw-bold">{{ product.name }}</td>
            <td>{{ product.description }}</td>
            <td>PHP {{ product.price }}</td>
            <td>
              <span :class="product.isActive ? 'badge bg-success' : 'badge bg-danger'">
                {{ product.isActive ? 'Active' : 'Archived' }}
              </span>
            </td>
            <td class="text-center">
              <button class="btn btn-outline-primary btn-sm me-2" data-bs-toggle="modal" :data-bs-target="'#editModal-' + product._id">
                Edit
              </button>
              <button @click="toggleStatus(product._id, product.isActive)" :class="product.isActive ? 'btn-outline-danger' : 'btn-outline-success'" class="btn btn-sm">
                {{ product.isActive ? 'Archive' : 'Activate' }}
              </button>
              
              <EditProductModal :product="product" @updated="$emit('refresh')" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <AddProductModal @productAdded="$emit('refresh')" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import api from '../api';
import { Notyf } from 'notyf';

import EditProductModal from './EditProductModal.vue';
import AddProductModal from './AddProductModal.vue'; 

const props = defineProps(['productsData']);
const emit = defineEmits(['refresh']);
const notyf = new Notyf();

const toggleStatus = async (id, isActive) => {
  try {
    const action = isActive ? 'archive' : 'activate';
    await api.patch(`/products/${id}/${action}`);
    notyf.success(`Product ${action}d!`);
    emit('refresh'); 
  } catch (err) {
    notyf.error("Action failed.");
  }
};
</script>