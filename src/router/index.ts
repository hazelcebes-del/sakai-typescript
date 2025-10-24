import { createRouter, createWebHistory } from "vue-router";
import EmptyPage from "../views/Empty.vue";

const routes = [
  // ==============================
  // AUTH LAYOUT (tanpa sidebar/topbar)
  // ==============================
  {
    path: "/auth",
    component: () => import("../layout/AuthLayout.vue"),
    children: [
      {
        path: "login",
        name: "login",
        component: () => import("../views/auth/Login.vue"),
        meta: { requiresAuth: false }, // login tidak perlu auth
      },
      {
        path: "error",
        name: "error",
        component: () => import("../views/auth/Error.vue"),
        meta: { requiresAuth: false },
      },
      {
        path: "access",
        name: "access",
        component: () => import("../views/auth/Access.vue"),
        meta: { requiresAuth: false },
      },
    ],
  },

  // ==============================
  // MAIN LAYOUT (dengan sidebar/topbar)
  // ==============================
  {
    path: "/",
    component: () => import("../layout/MainLayout.vue"),
    meta: { requiresAuth: true },
    children: [
      {
        path: "",
        name: "home",
        component: EmptyPage,
        meta: { requiresAuth: true },
      },
      {
        path: "application-config/area",
        name: "area",
        component: () => import("../views/applicationconfig/AreaPage.vue"),
        meta: { requiresAuth: true },
      },
      {
        path: "application-config/district",
        name: "district",
        component: () =>
          import("../views/applicationconfig/DistrictPage.vue"),
        meta: { requiresAuth: true },
      },
      {
        path: "application-config/property",
        name: "property",
        component: () =>
          import("../views/applicationconfig/PropertyPage.vue"),
        meta: { requiresAuth: true },
      },
      {
        path: "application-config/residence-type",
        name: "residence-type",
        component: () =>
          import("../views/applicationconfig/ResidenceTypePage.vue"),
        meta: { requiresAuth: true },
      },
    ],
  },
];

const baseURL = import.meta.env.VITE_BASE_URL || "";

const router = createRouter({
  history: createWebHistory(baseURL),
  routes,
});

// ============================================================
// ==============  ORIGINAL REMARKED GUARDS  ==================
// ============================================================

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

export default router;
