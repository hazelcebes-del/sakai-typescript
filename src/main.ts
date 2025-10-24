import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'
import plugins from './plugins'

import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import ConfirmationService from 'primevue/confirmationservice';
import ToastService from 'primevue/toastservice';

// ✅ PrimeVue Components
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Checkbox from 'primevue/checkbox';
import Toast from 'primevue/toast';
import Button from 'primevue/button';
import SelectButton from 'primevue/selectbutton';
import StyleClass from 'primevue/styleclass';

import './assets/styles.scss';

const app = createApp(App)
const pinia = createPinia()

app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: '.app-dark'
        }
    }
});

// ✅ Register PrimeVue components globally
app.directive('styleclass', StyleClass);

app.component('InputText', InputText);
app.component('Password', Password);
app.component('Checkbox', Checkbox);
app.component('Toast', Toast);
app.component('Button', Button);
app.component('SelectButton', SelectButton);

app.use(ToastService);
app.use(ConfirmationService);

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
