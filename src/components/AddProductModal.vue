<template>
  <div class="modal fade" id="addProductModal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog">
      <div class="modal-content border-0 shadow">
        <div class="modal-header bg-coral text-white border-0">
          <h5 class="modal-title fw-bold">Add New Product</h5>
          <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" @click="closeAndCleanup"></button>
        </div>
        <form @submit.prevent="handleAdd">
          <div class="modal-body p-4">
            <div class="mb-3 text-center" v-if="formData.imageLink">
               <img :src="formData.imageLink" class="img-thumbnail mb-2" style="height: 120px; object-fit: cover;" @error="(e) => e.target.src = 'https://placehold.co/600x400?text=Invalid+Link'">
            </div>
            
            <div class="mb-3">
              <label class="form-label fw-bold small">PRODUCT NAME</label>
              <input v-model="formData.name" type="text" class="form-control shadow-sm" required />
            </div>

            <div class="mb-3">
              <label class="form-label fw-bold small">CATEGORY</label>
              <select v-model="formData.category" class="form-select shadow-sm" required>
                <option value="" disabled>Select a category</option>
                <option value="Workstation">Workstation</option>
                <option value="Audio & Visual">Audio & Visual</option>
                <option value="Lifestyle">Lifestyle</option>
              </select>
            </div>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label fw-bold small">PRICE (PHP)</label>
                <input v-model.number="formData.price" type="number" class="form-control shadow-sm" required />
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label fw-bold small">IMAGE URL</label>
                <input v-model="formData.imageLink" type="text" class="form-control shadow-sm" placeholder="https://..." required />
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label fw-bold small">DESCRIPTION</label>
              <textarea v-model="formData.description" class="form-control shadow-sm" rows="2" required></textarea>
            </div>
          </div>
          <div class="modal-footer border-0">
            <button type="button" class="btn btn-light px-4" @click="closeAndCleanup">Cancel</button>
            <button type="submit" class="btn btn-coral px-4 fw-bold" :disabled="loading">
              {{ loading ? 'Saving...' : 'Add Product' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import api from '../api';
import notyf from '../plugins/notyf';
import { Modal } from 'bootstrap';

const emit = defineEmits(['productAdded']);
const loading = ref(false);

const formData = reactive({
  name: '',
  description: '',
  price: 0,
  imageLink: '',
  category: '' 
});

const closeAndCleanup = () => {
  const modalElement = document.getElementById('addProductModal');
  const modalInstance = Modal.getInstance(modalElement) || new Modal(modalElement);
  modalInstance.hide();
  
  document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
  document.body.classList.remove('modal-open');
  document.body.style = "";
};

const handleAdd = async () => {
  try {
    loading.value = true;
    await api.post('/products', formData);
    
    closeAndCleanup();
    notyf.success("Product added successfully!");
    
    Object.assign(formData, { name: '', description: '', price: 0, imageLink: '', category: '' });
    emit('productAdded'); 
  } catch (err) {
    const msg = err.response?.data?.message || "Check your inputs.";
    notyf.error(msg);
  } finally {
    loading.value = false;
  }
};
</script>