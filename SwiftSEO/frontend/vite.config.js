import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    proxy: {
      // اب Frontend خود ہی Backend سے بات کرے گا
      // آپ کو الگ سے 5000 والا لنک نہیں چاہیے ہوگا
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
})