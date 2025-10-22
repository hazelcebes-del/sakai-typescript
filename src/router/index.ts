import { createRouter, createWebHistory } from 'vue-router'
import Error401 from '../views/401.vue'
import Login from '../views/Login.vue';
import Schedule from '../views/Schedule.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: Login,
    meta: { requiresAuth: true }
  },
  {
    path: '/schedule',
    name: 'schedule',
    component: Schedule,
    meta: { requiresAuth: true }
  }
]

const baseURL = import.meta.env.VITE_BASE_URL || '';

const router = createRouter({
  history: createWebHistory(baseURL),
  routes
})

// Global navigation guard
// router.beforeEach(async (to, from, next) => {
//   const authStore = useAuthStore()

//   // Initialize auth state on first navigation
//   if (!authStore.isAuthenticated) {
//     const access_code = to.query.access_code as string ?? sessionStorage.getItem('access_code');
    
//     await authStore.initializeAuth(access_code);
//     sessionStorage.setItem('access_code', access_code); 
//   }

//   //console.log(authStore.isLoggedIn, authStore.isAuthenticated);

//   if (to.meta.requiresAuth && !authStore.isLoggedIn) {
//     // Redirect to login if route requires auth and user is not logged in
//     next({ name: '401' })
//   } else if (to.name === '401' && authStore.isLoggedIn) {
//     // Redirect to home if trying to access login while already logged in
//     next('/')
//   } else {
//     next()
//   }
// })

// Route guard for token refresh
// router.beforeResolve(async (to, from, next) => {
//   const authStore = useAuthStore()

//   // Check and refresh token if needed for protected routes
//   if (to.meta.requiresAuth && authStore.isLoggedIn) {
//     try {
//      // const dealerCode = to.query.dealerCode as string ?? sessionStorage.getItem('dealerCode');
//     //  await authStore.validateSession(dealerCode);
//      // sessionStorage.setItem('dealerCode', dealerCode);
//       next()
//     } catch (error) {
//       console.error('Token refresh failed:', error)
//       next({ name: '401' })
//     }
//   } else {
//     next()
//   }
// })

// router.afterEach((to) => {
//   if (Object.keys(to.query).length > 0) {
//     const newQuery = { ...to.query }

//     // remove a specific query param (e.g. "token")
//     delete newQuery.access_code;
//     // Only strip query if not already clean
//     router.replace({ path: to.path, query: newQuery })
//   }
// })
export default router