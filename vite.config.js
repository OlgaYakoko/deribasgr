import { defineConfig } from 'vite'

export default defineConfig({
  root: './public',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    copyPublicDir: false
  },
  server: {
    port: 5173,
    open: true
  }
})
