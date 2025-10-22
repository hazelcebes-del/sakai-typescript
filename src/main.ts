import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'
import plugins from './plugins'
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';

const app = createApp(App)
const pinia = createPinia()

app.use(PrimeVue, {
  theme: {
    preset: Aura
  }
});
app.use(pinia)
app.use(router)
app.use(plugins)

// Initialize authentication on app start
// const authStore = useAuthStore()
// authStore.initializeAuth()

// Global error handling for authentication
// app.config.errorHandler = (err, instance, info) => {
//   console.error('Global error:', err, info)
  
//   // Handle authentication errors globally
//   if (err && typeof err === 'object' && 'status' in err && err.status === 401) {
//     authStore.logout()
//   }
// }

app.mount('#app')