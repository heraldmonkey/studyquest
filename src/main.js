import { createApp } from 'vue'
import 'bootstrap/dist/css/bootstrap.min.css'
import '@fontsource/fredoka/latin-500.css'
import '@fontsource/fredoka/latin-600.css'
import '@fontsource/fredoka/latin-700.css'
import '@fontsource/nunito/latin-600.css'
import '@fontsource/nunito/latin-700.css'
import '@fontsource/nunito/latin-800.css'
import './styles/theme.css'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
