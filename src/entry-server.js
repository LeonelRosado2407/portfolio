// Build-time only: renders the page to HTML so crawlers get the text without running JS
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import i18n from './i18n'

export const render = () => renderToString(createSSRApp(App).use(i18n))
