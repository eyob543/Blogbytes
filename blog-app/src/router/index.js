import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

// Import your views
import HomePage from '../views/HomePage.vue'
import BlogDetail from '../views/BlogDetail.vue'
import AddBlogPage from '../views/AddBlogPage.vue'
import ProfilePage from '../views/ProfilePage.vue'
import AboutUsPage from '../views/AboutUsPage.vue'
import LoginForm from '../components/forms/LoginForm.vue' // Correct import
import SignUpPage from '../views/SignUpPage.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage,
  },
  {
    path: '/blogs/:id',
    name: 'BlogDetail',
    component: BlogDetail,
    props: true,
  },
  {
    path: '/add-blog',
    name: 'AddBlogPage',
    component: AddBlogPage,
    meta: { requiresAuth: true },
  },

  {
    path: '/profile',
    name: 'ProfilePage',
    component: ProfilePage,
    meta: { requiresAuth: true },
  },
  {
    path: '/about',
    name: 'AboutUsPage',
    component: AboutUsPage,
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginForm, // Correct component mapping
  },
  {
    path: '/signup',
    name: 'SignUp',
    component: SignUpPage,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const requiresAuth = to.meta.requiresAuth

  if (requiresAuth && !authStore.isLoggedIn) {
    next({ name: 'Login' })
  } else {
    next()
  }
})

export default router
