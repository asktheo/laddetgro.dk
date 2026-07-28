import { ViteSSG } from 'vite-ssg'
import { createPinia } from 'pinia'
import './style.css'

import App from './App.vue'
import { routes } from './router/routes'

export const createApp = ViteSSG(
  App,
  { routes },
  ({ app }) => {
    app.use(createPinia())
  }
)
