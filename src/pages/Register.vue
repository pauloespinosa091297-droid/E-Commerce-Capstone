<template>
    <div class="container py-5 mt-4">
        <form @submit.prevent="handleSubmit" class="col-md-6 mx-auto shadow-sm p-4 rounded bg-white border">
            <h1 class="mb-4 text-center fw-bold">Join the Sale</h1>

            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label text-muted">First Name</label>
                    <input type="text" class="form-control" v-model="firstName" required />
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label text-muted">Last Name</label>
                    <input type="text" class="form-control" v-model="lastName" required />
                </div>
            </div>

            <div class="mb-3">
                <label class="form-label text-muted">Email</label>
                <input type="email" class="form-control" v-model="email" required />
            </div>

            <div class="mb-3">
                <label class="form-label text-muted">Mobile No.</label>
                <input type="text" class="form-control" v-model="mobileNo" required />
            </div>

            <div class="mb-3">
                <label class="form-label text-muted">Password</label>
                <input type="password" class="form-control" v-model="password" required />
            </div>

            <div class="mb-4">
                <label class="form-label text-muted">Confirm Password</label>
                <input type="password" class="form-control" v-model="confirmPass" required />
            </div>

            <button 
                type="submit" 
                class="btn btn-coral w-100 py-2 fw-bold" 
                :disabled="!isEnabled"
            >
                Submit Registration
            </button>
            
            <p class="text-center mt-3 small text-muted">
                Already have an account? <router-link to="/login" class="text-coral fw-bold">Login</router-link>
            </p>
        </form>
    </div>
</template>

<script setup>
    import { watch, ref, onBeforeMount } from 'vue';
    import notyf from '../plugins/notyf';
    import { useRouter } from 'vue-router';
    import { useGlobalStore } from '../stores/global.js';
    import api from '../api.js';

    const firstName = ref("");
    const lastName = ref("");
    const email = ref("");
    const mobileNo = ref("");
    const password = ref("");
    const confirmPass = ref("");
    const isEnabled = ref(false);

    const router = useRouter();
    const globalStore = useGlobalStore();

    watch([email, password, confirmPass], () => {
        isEnabled.value = email.value && 
                          password.value && 
                          password.value.length >= 8 &&
                          password.value === confirmPass.value;
    });

    async function handleSubmit() {
        try {
            const response = await api.post('/users/register', {
                firstName: firstName.value,
                lastName: lastName.value,
                mobileNo: mobileNo.value,
                email: email.value,
                password: password.value
            });

            if(response.status === 201 || response.status === 200) {
                notyf.success("Welcome! Registration Successful.");
                router.push('/login');
            }
        } catch (e) {
            notyf.error(e.response?.data?.message || "Registration Failed.");
        }
    }

    onBeforeMount(() => {
        if(globalStore.user.token) router.push('/');
    });
</script>

<style scoped>
.btn-coral {
  background-color: #FF5A5A;
  color: white;
  border: none;
}
.btn-coral:hover {
  background-color: #e54e4e;
  color: white;
}
.btn-coral:disabled {
  background-color: #ffb4b4;
  cursor: not-allowed;
}
.text-coral { color: #FF5A5A; }
</style>