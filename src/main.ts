import './assets/css/font.css'
import './assets/css/style.css'
import './assets/css/button.css'
import 'flatpickr/dist/flatpickr.min.css'
import 'vue-advanced-cropper/dist/style.css'
import axios from './axios'
import VueCookies from 'vue-cookies';

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import { createI18n } from 'vue-i18n'
import ko from './assets/locales/ko.json'
import en from './assets/locales/en.json'

import App from './App.vue'
import router from './router'

// Create an i18n instance with options
const i18n = createI18n({
  locale: 'ko', // set locale
  fallbackLocale: 'ko', // set fallback locale
  messages: {
    ko,
    en
  }
})

const app = createApp(App)

app.use(VueCookies)
app.use(createPinia())
app.use(router)
app.use(i18n)

app.config.globalProperties.$axios = axios;
app.config.globalProperties.$cookies.config('1d');

app.mount('#app')
