import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Set VITE_BASE when deploying to a subpath (e.g. GitHub Pages: /Myportfolio/)
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
