import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import VueKonva from 'vue-konva'

const app = createApp(App)

// Wajib: Daftarkan Pinia dan Konva
app.use(createPinia())
app.use(VueKonva)

app.mount('#app')