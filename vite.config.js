import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Deployed at the domain root on Vercel.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
