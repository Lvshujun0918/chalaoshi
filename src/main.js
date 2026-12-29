import { createApp } from 'vue'
import { init } from '@openrum/browser'
import './style.css'
import App from './App.vue'

init({
  dsn: 'https://orr_pk_a98JXREX7PAVnuYIY57WKGC_EayxIhFq_O2kUOR4gcE@rum.cszj.wang/ingest/v1/envelope',
  environment: 'production',
})

createApp(App).mount('#app')
