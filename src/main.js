import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { analyticsService } from './services/rudderstack' 

// Fungsi init analytic service rudderstack
analyticsService.init()

const app = createApp(App)
app.use(router)
app.mount('#app')
