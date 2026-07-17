import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// Nahw Quest — responsive web build.
// `base: './'` keeps asset paths relative so the same dist/ works both on the
// web and inside the Capacitor native webview (which serves from the filesystem).
export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      // Two entry points: the game (index.html) and the admin dashboard (admin.html).
      input: {
        main: 'index.html',
        admin: 'admin.html',
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Nahw Quest',
        short_name: 'Nahw Quest',
        description: 'Learn Arabic grammar (Nahw) one quest at a time.',
        theme_color: '#ec3013',
        background_color: '#f3f2f2',
        display: 'standalone',
        orientation: 'portrait',
        start_url: './',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,woff2,png,svg}'],
      },
    }),
  ],
});
