import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // Same value in the client and prerender builds, so the footer's
    // copyright year hydrates without a mismatch.
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
})
