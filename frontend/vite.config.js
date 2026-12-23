import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Firebase and Leaflet together make the app about 1 MB (300 kB zipped).
    // That is fine for this demo, so we only raise the warning limit.
    chunkSizeWarningLimit: 1200,
  },
})
