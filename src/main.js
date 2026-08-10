import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { purgeLegacyProfileData } from '@/stores/profile'

import './styles/variables.css'
import './styles/globals.css'
import './styles/animations.css'
import './styles/utilities.css'
import './styles/navbar.css'
import './styles/footer.css'
import './styles/Home.css'
import './styles/About.css'
import './styles/Features.css'
import './styles/HowItWorks.css'
import './styles/FAQ.css'

purgeLegacyProfileData()

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
