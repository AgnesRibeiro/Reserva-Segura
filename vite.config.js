import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // Isso ajuda a garantir que todos os recursos sejam cacheados corretamente
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      },
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
      manifest: {
        name: 'Projeto Resi Oficial', // Nome completo
        short_name: 'ResiPWA', // Nome que aparece embaixo do ícone no celular
        description: 'Meu incrível aplicativo PWA',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any' // Garante que o ícone funcione em qualquer contexto
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          }
        ]
      }
    })
  ],
  // Configuração para evitar conflito com outros PWAs no meu computador
  preview: {
    port: 5000, // Define uma porta fixa diferente da padrão (4173)
    strictPort: true
  }
})
