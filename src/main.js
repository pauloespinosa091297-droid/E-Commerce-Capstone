import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import "notyf/notyf.min.css";

import 'bootstrap-icons/font/bootstrap-icons.css'; 
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from "pinia";
import App from './App.vue'

import ProductsPage from "./pages/Products.vue";

import HomePage from "./pages/Home.vue";
import RegisterPage from "./pages/Register.vue";
import LoginPage from "./pages/Login.vue";
import LogoutPage from "./pages/Logout.vue";
import ErrorPage from "./pages/Error.vue";
import CartPage from "./pages/Cart.vue";
import OrdersPage from "./pages/Orders.vue";
import ProfileSettingsPage from "./pages/ProfileSettings.vue";
import ProductDetail from './pages/ProductDetail.vue';

import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            name: "Home",
            component: HomePage,
        },
        {
            path: "/products",
            name: "Products",
            component: ProductsPage,
        },
        {
            path: "/register",
            name: "Register",
            component: RegisterPage,
        },
        {
            path: "/orders",
            name: "Orders",
            component: OrdersPage
        },
        {
            path: "/login",
            name: "Login",
            component: LoginPage,
        },
        {
            path: "/logout",
            name: "Logout",
            component: LogoutPage,
        },
        {
            path: "/cart",
            name: "Cart",
            component: CartPage
        },
        {
          path: '/profile',
          name: 'Profile',
          component: ProfileSettingsPage, 
          meta: { requiresAuth: true }
        },
        {
          path: '/products/:id',
          name: 'product-detail',
          component: ProductDetail
        },
        {
            path: "/:catchAll(.*)",
            component: ErrorPage
        }
    ]
});

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount("#app");
