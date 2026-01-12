
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@/styles/common.scss'
import App from './App.vue'
import router from './router'
import { lazyLoader } from '@/directive/index.js'
import { componentsPlugin } from '@/components/index'
const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(lazyLoader)
app.use(componentsPlugin)
app.mount('#app')

