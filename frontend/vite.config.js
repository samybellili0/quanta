import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const p = id.replace(/\\/g, '/');
          if (p.includes('/node_modules/')) {
            if (p.includes('/framer-motion/') || p.includes('/motion-dom/') || p.includes('/motion-utils/')) {
              return 'vendor-motion';
            }
            if (p.includes('/lucide-react/')) return 'vendor-icons';
            if (p.includes('/react-router') || p.includes('/@remix-run/')) return 'vendor-router';
            if (p.includes('/react/') || p.includes('/react-dom/') || p.includes('/scheduler/')) {
              return 'vendor-react';
            }
            return 'vendor';
          }
          if (p.includes('/src/data/activities')) return 'data-activities';
        },
      },
    },
  },
})
