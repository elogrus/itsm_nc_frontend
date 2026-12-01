import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'

// GitHub Pages раздаёт проект по пути /<имя репозитория>/, а не из корня домена.
// Локально base остаётся '/', поэтому dev-сервер и redirect URI не меняются.
const base = process.env.VITE_BASE_PATH || '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      '/desk-api': {
        target: 'https://desk.makar-star.space',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/desk-api/, ''),
      },
    },
  },
})
