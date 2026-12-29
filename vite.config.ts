import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  base: '/english-without-barriers/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['favicon.svg', 'icon-192.png', 'icon-512.png'],
      manifest: {
        name: 'إتقان أكاديمي — English Without Barriers',
        short_name: 'إتقان أكاديمي',
        description: 'منصة مجانية لتعلّم الإنجليزية للعمل والنطق البريطاني والأمريكي والقواعد من A1 حتى C2.',
        lang: 'ar',
        dir: 'rtl',
        start_url: '/english-without-barriers/',
        scope: '/english-without-barriers/',
        display: 'standalone',
        background_color: '#f6f4ee',
        theme_color: '#2f6b5f',
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable',
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,json,webmanifest}'],
        globIgnores: ['data/words.json', 'data/tracks/general.json', 'assets/pdf-*.js', 'assets/pdf.worker*', 'assets/lib-*.js', 'assets/index.esm-*.js'],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        navigateFallback: '/english-without-barriers/index.html',
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        runtimeCaching: [
          {
            urlPattern: /\/data\/tracks\/general\.json$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'ewb-general-words',
              expiration: { maxEntries: 2, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
        ],
      },
    }),
  ],
})
