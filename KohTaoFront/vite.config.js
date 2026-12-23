import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import seoPlugin from './seo/vitePluginSeo.js'

// https://vite.dev/config/
// Tres páginas: la portada, la oferta de empleo y la carta digital (HTML propio para que al compartir el enlace se vea su vista previa)
export default defineConfig({
  plugins: [react(), seoPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        empleo: resolve(import.meta.dirname, 'trabaja-con-nosotros/index.html'),
        carta: resolve(import.meta.dirname, 'carta/index.html'),
      },
    },
  },
})
