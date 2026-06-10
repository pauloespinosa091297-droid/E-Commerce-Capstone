import { defineStore } from 'pinia';
import api from '../api';

export const useGlobalStore = defineStore('global', {
  state: () => ({
    user: {
      token: localStorage.getItem('token') || null,
      isAdmin: localStorage.getItem('isAdmin') === 'true', 
      firstName: '',
      lastName: '',
      email: '',
      imageLink: '',
      mobileNo: '',
      bio: '',
      isLoading: false
    }
  }),
  actions: {
    async getUserDetails() {
      if (!this.user.token) return;
      
      this.user.isLoading = true;
      try {
        const { data } = await api.get('/users/details');
        const userData = data.user || data;
        
        this.user.firstName = userData.firstName || '';
        this.user.lastName = userData.lastName || '';
        this.user.email = userData.email || '';
        this.user.imageLink = userData.imageLink || '';
        this.user.mobileNo = userData.mobileNo || '';
        this.user.bio = userData.bio || '';
        this.user.isAdmin = userData.isAdmin || false;

        localStorage.setItem('isAdmin', this.user.isAdmin);
      } catch (err) {
        console.error("Session expired or invalid token");
        this.logout();
      } finally {
        this.user.isLoading = false;
      }
    },
    logout() {
      this.user = {
        token: null,
        firstName: '',
        lastName: '',
        email: '',
        isAdmin: false,
        imageLink: '',
        mobileNo: '',
        bio: '',
        isLoading: false
      };
      
      localStorage.removeItem('token');
      localStorage.removeItem('isAdmin');
    }
  }
});