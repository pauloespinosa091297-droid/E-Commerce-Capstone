<template>
  <div class="container py-5 mt-5">
    <div class="mb-4">
      <h2 class="fw-bold">Profile Settings</h2>
      <p class="text-muted">Manage your account information and security preferences.</p>
    </div>

    <div v-if="globalStore.user.isLoading" class="text-center py-5">
      <div class="spinner-border text-coral" role="status"></div>
      <p class="mt-2 text-muted">Loading profile...</p>
    </div>

    <div class="row g-4" v-else>
      <div class="col-lg-4">
        <div class="card border-0 shadow-sm rounded-4 p-4 text-center">
          <div class="position-relative d-inline-block mx-auto mb-3">
            <img :src="globalStore.user?.imageLink || 'https://ui-avatars.com/api/?name=' + globalStore.user?.firstName + '&background=FF5A5A&color=fff&size=128'" 
                 class="rounded-circle border border-4 border-white shadow-sm" 
                 style="width: 120px; height: 120px; object-fit: cover;"
                 @error="(e) => e.target.src = 'https://ui-avatars.com/api/?name=User&background=ccc'">
          </div>
          <h4 class="fw-bold mb-0">{{ globalStore.user?.firstName }} {{ globalStore.user?.lastName }}</h4>
          <p class="text-muted small">{{ globalStore.user?.isAdmin ? 'Administrator' : 'Verified Member' }}</p>
          
          <hr class="my-4 text-muted opacity-25">
          
          <div class="text-start small">
            <div class="d-flex justify-content-between mb-2">
              <span class="text-muted">Email</span>
              <span class="fw-bold text-truncate ms-2">{{ globalStore.user?.email }}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
              <span class="text-muted">Mobile</span>
              <span class="fw-bold">{{ globalStore.user?.mobileNo || 'Not set' }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-8">
        <div class="card border-0 shadow-sm rounded-4 p-4 mb-4">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <div class="d-flex align-items-center gap-2">
              <i class="bi bi-person text-coral fs-4"></i>
              <h5 class="fw-bold m-0">Personal Information</h5>
            </div>
            <button 
              @click="toggleEdit" 
              class="btn btn-sm fw-bold transition-all shadow-none"
              :class="isEditing ? 'btn-outline-secondary' : 'btn-link text-coral text-decoration-none'"
            >
              {{ isEditing ? 'Cancel' : 'Edit' }}
            </button>
          </div>
          
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label small fw-bold text-muted text-uppercase">First Name</label>
              <input type="text" v-model="profileForm.firstName" :disabled="!isEditing" class="form-control border-0 py-2 shadow-none" :class="isEditing ? 'bg-white border-coral-active' : 'bg-light'">
            </div>
            <div class="col-md-6">
              <label class="form-label small fw-bold text-muted text-uppercase">Last Name</label>
              <input type="text" v-model="profileForm.lastName" :disabled="!isEditing" class="form-control border-0 py-2 shadow-none" :class="isEditing ? 'bg-white border-coral-active' : 'bg-light'">
            </div>
            <div class="col-md-6">
              <label class="form-label small fw-bold text-muted text-uppercase">Mobile Number</label>
              <input type="text" v-model="profileForm.mobileNo" :disabled="!isEditing" class="form-control border-0 py-2 shadow-none" :class="isEditing ? 'bg-white border-coral-active' : 'bg-light'">
            </div>
            <div class="col-md-6">
              <label class="form-label small fw-bold text-muted text-uppercase">Email Address</label>
              <input type="email" class="form-control bg-light border-0 py-2" :value="globalStore.user?.email" readonly disabled>
            </div>
            
            <div class="col-md-12">
              <label class="form-label small fw-bold text-muted text-uppercase">Profile Image URL</label>
              <input type="text" v-model="profileForm.imageLink" :disabled="!isEditing" class="form-control border-0 py-2 shadow-none" :class="isEditing ? 'bg-white border-coral-active' : 'bg-light'">
            </div>

            <div class="col-md-12">
              <label class="form-label small fw-bold text-muted text-uppercase">Bio</label>
              <textarea v-model="profileForm.bio" :disabled="!isEditing" class="form-control border-0 shadow-none" rows="3" :class="isEditing ? 'bg-white border-coral-active' : 'bg-light'"></textarea>
            </div>
            
            <div class="col-md-12 text-end mt-3" v-if="isEditing">
              <button @click="handleProfileUpdate" class="btn btn-coral rounded-pill px-4 fw-bold shadow-sm">Save Changes</button>
            </div>
          </div>
        </div>

        <div class="card border-0 shadow-sm rounded-4 p-4">
          <div class="d-flex align-items-center gap-2 mb-4">
            <i class="bi bi-shield-lock text-coral fs-4"></i>
            <h5 class="fw-bold m-0">Security & Password</h5>
          </div>

          <div class="row g-3">
            <div class="col-md-12">
              <label class="form-label small fw-bold text-muted text-uppercase">Current Password</label>
              <div class="input-group">
                <input :type="showCurrent ? 'text' : 'password'" v-model="passwords.current" class="form-control bg-light border-0 py-2 shadow-none">
                <button class="btn btn-light border-0" @click="showCurrent = !showCurrent" type="button">
                  <i :class="showCurrent ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                </button>
              </div>
            </div>

            <div class="col-md-6">
              <label class="form-label small fw-bold text-muted text-uppercase">New Password</label>
              <div class="input-group">
                <input :type="showNew ? 'text' : 'password'" v-model="passwords.new" class="form-control bg-light border-0 py-2 shadow-none">
                <button class="btn btn-light border-0" @click="showNew = !showNew" type="button">
                  <i :class="showNew ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                </button>
              </div>
            </div>

            <div class="col-md-6">
              <label class="form-label small fw-bold text-muted text-uppercase">Confirm New Password</label>
              <div class="input-group">
                <input :type="showConfirm ? 'text' : 'password'" v-model="passwords.confirm" class="form-control bg-light border-0 py-2 shadow-none">
                <button class="btn btn-light border-0" @click="showConfirm = !showConfirm" type="button">
                  <i :class="showConfirm ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                </button>
              </div>
            </div>

            <div class="col-md-12 text-end mt-4">
              <button @click="handlePasswordUpdate" class="btn btn-dark rounded-pill px-4 fw-bold shadow-sm">Update Password</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { useGlobalStore } from '../stores/global';
import api from '../api';
import notyf from '../plugins/notyf';

const globalStore = useGlobalStore();
const isEditing = ref(false);

const profileForm = ref({
  firstName: '',
  lastName: '',
  mobileNo: '',
  bio: '',
  imageLink: ''
});

const passwords = ref({ current: '', new: '', confirm: '' });
const showCurrent = ref(false);
const showNew = ref(false);
const showConfirm = ref(false);

const fillForm = () => {
 
  if (globalStore.user.token) {
    profileForm.value = {
      firstName: globalStore.user.firstName || '',
      lastName: globalStore.user.lastName || '',
      mobileNo: globalStore.user.mobileNo || '',
      bio: globalStore.user.bio || '',
      imageLink: globalStore.user.imageLink || ''
    };
  }
};

const toggleEdit = () => {
  if (isEditing.value) {
    fillForm(); 
  }
  isEditing.value = !isEditing.value;
};


onMounted(() => {
  if (!globalStore.user.firstName && globalStore.user.token) {
    globalStore.getUserDetails();
  } else {
    fillForm();
  }
});


watch(() => globalStore.user.isLoading, (loading) => {
  if (!loading) fillForm();
});

const handleProfileUpdate = async () => {
  try {
    const { data } = await api.patch('/users/update-profile', profileForm.value);
    const updatedUser = data.user || data;

    
    globalStore.user.firstName = updatedUser.firstName;
    globalStore.user.lastName = updatedUser.lastName;
    globalStore.user.mobileNo = updatedUser.mobileNo;
    globalStore.user.bio = updatedUser.bio;
    globalStore.user.imageLink = updatedUser.imageLink;
    
    notyf.success("Profile updated successfully!");
    isEditing.value = false;
  } catch (err) {
    notyf.error(err.response?.data?.message || "Something went wrong.");
  }
};

const handlePasswordUpdate = async () => {
  if (!passwords.value.current || !passwords.value.new) return notyf.error("Fields cannot be empty.");
  if (passwords.value.new !== passwords.value.confirm) return notyf.error("Passwords do not match.");

  try {
    const response = await api.patch('/users/update-password', {
      currentPassword: passwords.value.current,
      newPassword: passwords.value.new
    });
    notyf.success(response.data.message);
    passwords.value = { current: '', new: '', confirm: '' };
  } catch (err) {
    notyf.error(err.response?.data?.error || "Invalid current password.");
  }
};
</script>

<style scoped>
.text-coral { color: #FF5A5A !important; }
.btn-coral { background-color: #FF5A5A !important; color: white !important; border: none; }
.btn-coral:hover { background-color: #e54e4e !important; }
.border-coral-active { border: 1px solid #FF5A5A !important; }
</style>