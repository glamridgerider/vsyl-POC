import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
      '@components': '/src/components',
      '@hooks': '/src/hooks',
      '@types': '/src/types',
      '@utils': '/src/utils',
      '@contexts': '/src/contexts'
    }
  },
  // Add this server configuration
  server: {
    host: '0.0.0.0', // This makes it accessible from your local network
    port: 1574,      // Ensure it uses your desired port
  }
})
