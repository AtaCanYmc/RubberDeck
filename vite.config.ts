import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => ({
  // GitHub Pages serves the app under /RubberDeck/. Capacitor (mode "capacitor") serves dist from the webview root.
  base: mode === 'production' ? '/RubberDeck/' : '/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // Native apps bundle their assets; a service worker would keep serving the old ones after an app update.
      disable: mode === 'capacitor',
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'RubberDeck',
        short_name: 'RubberDeck',
        description: 'Unified BLE 5.0 and USB CDC control console for RubberOtter and RubberOrca HID devices.',
        theme_color: '#09090b',
        background_color: '#09090b',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          {
            src: 'favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        // The about page is a website page, not part of the offline app shell.
        globIgnores: ['about.html', 'og.png', 'apple-touch-icon.png'],
        navigateFallbackDenylist: [/\/about\.html$/],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      input: { main: 'index.html', about: 'about.html' },
    },
  },
}));
