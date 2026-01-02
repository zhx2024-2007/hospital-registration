import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import LoginHome from '../views/LoginHome.vue'
import DoctorHome from '../views/DoctorHome.vue'
import PatientHome from '../views/PatientHome.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    component: LoginHome
  },
  {
    path: '/doctor',
    component: DoctorHome
  },
  {
    path: '/patient',
    component: PatientHome
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
