import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { analytics } from './analytics.ts'

// https://vite.dev/config/
// The public address, without a trailing slash. GitHub Actions supplies SITE_URL.
const siteUrl = (process.env.SITE_URL || 'https://ahtashamtariq.github.io').replace(/\/+$/, '')

export default defineConfig(({ mode }) => ({
  // Relative asset URLs work on any GitHub Pages path (user site or project site).
  base: './',
  plugins: [
    react(),
    analytics(loadEnv(mode, process.cwd(), 'VITE_').VITE_CF_BEACON_TOKEN),
    tailwindcss(),
    {
      // Link previews, canonical tags and structured data need full addresses.
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
    },
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
}))
