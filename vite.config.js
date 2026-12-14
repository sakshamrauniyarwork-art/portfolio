import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// When building for GitHub Pages, the site is served from /<repo-name>/.
// Locally (dev + preview) it stays at the root.
const repoName = 'portfolio'
const base = process.env.GITHUB_PAGES ? `/${repoName}/` : '/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
})