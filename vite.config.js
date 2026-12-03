import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // En Vercel se sirve desde la raíz; en GitHub Pages, desde /Portafolio/
  base: process.env.VERCEL || process.env.BASE_ROOT ? '/' : '/Portafolio/',
  plugins: [react(), tailwindcss()],
})
