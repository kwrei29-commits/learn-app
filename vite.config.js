import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { createApiMiddleware } from './server/middleware.js'

// LearnHub API (auth, progress sync, achievement claims) is mounted on the same
// origin in dev and preview so the browser never needs a separate API host.
const learnhubApiPlugin = () => ({
  name: 'learnhub-api',
  configureServer(server) {
    server.middlewares.use(createApiMiddleware())
  },
  configurePreviewServer(server) {
    server.middlewares.use(createApiMiddleware())
  },
})

// https://vite.dev/config/
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        // Pisahkan vendor React agar cache-nya tidak ikut berubah setiap kali
        // kode aplikasi berubah.
        manualChunks(id) {
          if (id.includes('node_modules') && /[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react';
          return undefined;
        },
      },
    },
  },
  plugins: [
    react(),
    learnhubApiPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.js',
      includeAssets: ['favicon.ico', 'robots.txt', 'default-avatar.svg'],
      manifest: {
        name: 'LearnHub - Belajar Seru & Efektif',
        short_name: 'LearnHub',
        description: 'Platform belajar interaktif dengan gamifikasi: matematika, bahasa, sains, informatika. Daily challenge, achievement, leaderboard.',
        theme_color: '#3b82f6',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait-primary',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable'
          }
        ],
        categories: ['education', 'productivity'],
        screenshots: [],
        shortcuts: [
          {
            name: 'Tantangan Harian',
            short_name: 'Daily Challenge',
            description: 'Buka tantangan harian untuk XP bonus',
            url: '/daily-challenges',
            icons: [{ src: '/icon-192.png', sizes: '192x192' }]
          },
          {
            name: 'Dashboard',
            short_name: 'Dashboard',
            description: 'Lihat progress belajar Anda',
            url: '/',
            icons: [{ src: '/icon-192.png', sizes: '192x192' }]
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/firestore\.googleapis\.com\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'firebase-cache',
              expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 },
              networkTimeoutSeconds: 10
            }
          },
          {
            urlPattern: /^https:\/\/identitytoolkit\.googleapis\.com\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'auth-cache',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 }
            }
          },
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp)$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'images-cache',
              expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 30 }
            }
          }
        ]
      },
      devOptions: {
        // Service worker hanya relevan pada build produksi. Saat dev, Vite
        // menyajikan /sw.js sebagai HTML sehingga registrasi gagal dengan
        // error MIME type yang mengotori console.
        enabled: false,
        type: 'module'
      }
    })
  ],
})
