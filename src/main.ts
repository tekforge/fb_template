import { createApp } from 'vue';
import { createPinia } from 'pinia';
import PrimeVue from 'primevue/config';
import ToastService from 'primevue/toastservice';
import App from './App.vue';
import router from './routes';
import customAuraPreset from './styles/primevue-theme';
import './styles/main.scss';

// Create Vue app
const app = createApp(App);

// Create Pinia store
const pinia = createPinia();

// Use plugins
app.use(pinia);
app.use(router);
app.use(PrimeVue, {
  theme: {
    preset: customAuraPreset,
    options: {
      prefix: 'p',
      darkModeSelector: '.dark-mode',
      cssLayer: false,
    },
  },
});
app.use(ToastService);

// Mount app
app.mount('#app');

