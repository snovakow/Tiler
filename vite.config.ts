import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative asset paths, so the build runs from any folder
  base: '',
  build: {
    // three.js and React Three Fiber make one chunk of over 1 MB; it's one page, so it isn't split
    chunkSizeWarningLimit: 1600,
  },
})
