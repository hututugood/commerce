import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login/index.vue'
import Layout from '@/views/Layout/index.vue'
import Home from '@/views/Home/home.vue'
import Category from '@/views/Category/index.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      component: Login,
    },
    {
      path:'/',
      component:Layout,
      children:[
        {
          path:'',
          component:Home,
        },
        {
          path:'category/:id',
          component:Category,
        }
      ]
    }
  ],
})

export default router
