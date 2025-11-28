import { createRouter, createWebHistory } from 'vue-router'
import Login from '../pages/login.vue'
import Index from '../pages/index.vue'
import AboutUs from '../pages/aboutUs.vue'
import DefaultLayout from '../layouts/DefaultLayout.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/',
    component: DefaultLayout,
    children: [
      {
        path: '',
        name: 'Home',
        component: Index
      },
      {
        path: 'aboutUs',
        name: 'AboutUs',
        component: AboutUs
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

