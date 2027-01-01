import path from 'node:path'

import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    cloudflare({
      viteEnvironment: {
        name: 'worker',
      },
    }),
  ],
  environments: {
    worker: {
      build: {
        sourcemap: true,
      },
    },
  },
})
