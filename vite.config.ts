import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Learning Guide',
        short_name: 'Learning',
        description: 'Learning resources and guidance.',
        theme_color: '#f4f4ef',
        background_color: '#f4f4ef',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [
          { src: '/icons/learning-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/learning-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/learning-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/chat(?:\/|$)/],
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2,webmanifest}'],
        runtimeCaching: [
          {
            urlPattern: /\/chat(?:\/|$)/,
            method: 'POST',
            handler: 'NetworkOnly',
          },
        ],
      },
    }),
  ],
  server: { port: 5173, host: true },
});
