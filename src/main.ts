import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index'

// 创建Vue实例并挂载
const app = createApp(App)
app.use(router)
app.mount('#app')
