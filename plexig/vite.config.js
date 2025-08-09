import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import scrollbar from 'tailwind-scrollbar'

import tailwindcss from '@tailwindcss/vite'
// ,require('tailwind-scrollbar-hide'),scrollbar()


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
})
