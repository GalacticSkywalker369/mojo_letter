import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // You can use the specific URL or simply 'true' to allow any ngrok domain
    allowedHosts: true 
  }
})