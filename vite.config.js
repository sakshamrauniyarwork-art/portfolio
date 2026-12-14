import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// For GitHub Pages we build with:  vite build --base=/portfolio/
// (see the "build:pages" script in package.json)
export default defineConfig({
  plugins: [react(), tailwindcss()],
})