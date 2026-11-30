import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'El Paraiso Frio',
        short_name: 'ParaisoFrio',
        description: 'Helados artesanales mas queridos de Medellin',
        theme_color: '#f73737',
        background_color: '#ffffff',
        display: 'standalone'
      }
    })
  ],
  build: {
    outDir: 'dist'
  }
})
