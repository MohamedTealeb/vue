import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.jsx'
import About from '../views/About.jsx'
import Login from '../views/Login.jsx'
import Signin from '@/views/Signin.jsx'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  {path :'/login', component: Login },
  {path :'/signin', component: Signin }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
