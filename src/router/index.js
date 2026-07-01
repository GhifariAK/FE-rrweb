// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import UserView from '../views/UserView.vue'
import AdminView from '../views/AdminView.vue'
import ReplayView from '../views/ReplayerView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: UserView },
    { path: '/admin', component: AdminView },
    { path: '/replay', component: ReplayView }
  ]
})

export default router