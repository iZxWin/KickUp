import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import Login from './views/Login.vue'

const routes = [
  { path: '/', name: 'login', component: Login }, // Root now shows login as the first page
  { path: '/home', name: 'home', component: Home }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
