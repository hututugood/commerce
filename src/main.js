
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@/styles/common.scss'
import App from './App.vue'
import router from './router'
import { lazyLoader } from '@/directive/index.js'
const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(lazyLoader)
app.mount('#app')

