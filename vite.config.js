import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  define: {
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false'
  },
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  optimizeDeps: {
    esbuildOptions: {
      define: {
        global: 'globalThis'
      }
    },
    exclude: ['@apollo/client/react']
  },
  server: {
    proxy: {
      '/tasks': {
        target: 'http://localhost:3100',
        changeOrigin: true,
      },
      '/users': {
        target: 'http://localhost:3100',
        changeOrigin: true,
      }
    }
  }
})
