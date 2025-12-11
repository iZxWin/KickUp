import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import Login from './views/Login.vue'
import Register from './views/Register.vue'
import HomeAdmin from './views/HomeAdmin.vue'
import Reservations from './views/Reservations.vue' 
import AboutUs from './views/About-us.vue'


const routes = [
  { path: '/', redirect: '/login' }, // default route
  { path: '/login', name: 'login', component: Login },
  { path: '/register', name: 'register', component: Register},
  { path: '/home', name: 'home', component: Home },
  { path: '/admin', name: 'admin', component: HomeAdmin },
  { path: '/reservations', name: 'reservations', component: Reservations },
  { path: '/about-us', name: 'about-us', component: AboutUs }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard to protect routes
router.beforeEach((to, from, next) => {
  const user = JSON.parse(localStorage.getItem("user"));

  // If no user is logged in and the route is not login or register → redirect to login
  if (!user && to.name !== "login" && to.name !== "register") {
    return next({ name: "login" });
  }

  // If the route is admin and the user is NOT admin → redirect to normal home
  if (to.name === "admin" && user?.role !== "admin") {
    return next({ name: "home" });
  }

  next();
});

export default router
