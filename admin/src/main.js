import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

// 1. Impor router yang sudah kita buat
import router from './router'

import 'bootstrap/dist/js/bootstrap.bundle.min.js'

const app = createApp(App)
app.use(createPinia())

// 2. Gunakan router di aplikasi Vue
app.use(router)

app.mount('#app')