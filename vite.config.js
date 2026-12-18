import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For a sub-path deployment (e.g. GitHub Pages) build with VITE_BASE=/repo-name/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
})
