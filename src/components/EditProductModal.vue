<template>
  <div class="modal fade" :id="'editModal-' + product._id" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog">
      <div class="modal-content border-0 shadow">
        <div class="modal-header bg-coral text-white border-0">
          <h5 class="modal-title fw-bold">Edit Product</h5>
          <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
        </div>
        
        <form @submit.prevent="handleUpdate">
          <div class="modal-body p-4">
            <div class="mb-3">
              <label class="form-label fw-bold small text-muted">PRODUCT NAME</label>
              <input v-model="formData.name" type="text" class="form-control shadow-sm" required />
            </div>

            <div class="mb-3">
              <label class="form-label fw-bold small text-muted">CATEGORY</label>
              <select v-model="formData.category" class="form-select shadow-sm" required>
                <option value="Workstation">Workstation</option>
                <option value="Audio & Visual">Audio & Visual</option>
                <option value="Lifestyle">Lifestyle</option>
              </select>
            </div>

            <div class="mb-3">
              <label class="form-label fw-bold small text-muted">DESCRIPTION</label>
              <textarea v-model="formData.description" class="form-control shadow-sm" rows="3" required></textarea>
            </div>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label fw-bold small text-muted">PRICE (PHP)</label>
                <input v-model.number="formData.price" type="number" class="form-control shadow-sm" required />
              </div>

              <div class="col-md-6 mb-3">
                <label class="form-label fw-bold small text-muted">IMAGE URL</label>
                <input v-model="formData.imageLink" type="text" class="form-control shadow-sm" />
              </div>
            </div>

            <div v-if="formData.imageLink" class="mt-2 text-center bg-light p-2 rounded border">
               <p class="small text-muted mb-1">Current Preview:</p>
               <img :src="formData.imageLink" class="rounded shadow-sm" style="max-height: 120px; max-width: 100%; object-fit: contain;" />
            </div>
          </div>

          <div class="modal-footer border-0">
            <button type="button" class="btn btn-light px-4" data-bs-dismiss="modal">Cancel</button>
            <button type="submit" class="btn btn-coral px-4 fw-bold">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import api from '../api';
import notyf from '../plugins/notyf'; 
import { Modal } from 'bootstrap';

const props = defineProps(['product']);
const emit = defineEmits(['updated']);

const formData = reactive({
  name: props.product.name,
  description: props.product.description,
  price: props.product.price,
  imageLink: props.product.imageLink || '',
  category: props.product.category || 'Workstation' 
});

const handleUpdate = async () => {
  try {
    await api.patch(`/products/${props.product._id}/update`, formData);
    
    const modalElement = document.getElementById('editModal-' + props.product._id);
    const modalInstance = Modal.getInstance(modalElement);
    if (modalInstance) {
      modalInstance.hide();
    }

    const backdrop = document.querySelector('.modal-backdrop');
    if (backdrop) backdrop.remove();
    document.body.classList.remove('modal-open');
    document.body.style = "";

    notyf.success("Product updated successfully!");
    emit('updated'); 
    
  } catch (err) {
    notyf.error(err.response?.data?.message || "Update failed.");
  }
};
</script>