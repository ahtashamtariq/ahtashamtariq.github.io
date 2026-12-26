import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { analytics } from './analytics.ts'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  // Relative asset URLs work on any GitHub Pages path (user site or project site).
  base: './',
  plugins: [
    react(),
    analytics(loadEnv(mode, process.cwd(), 'VITE_').VITE_CF_BEACON_TOKEN),
    tailwindcss(),
    {
      // Link previews need full addresses. GitHub Actions supplies SITE_URL.
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', process.env.SITE_URL ?? '.'),
      generateBundle() {
        const url = process.env.SITE_URL
        if (!url) return // A sitemap needs the real address.
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}/</loc></url></urlset>\n`,
        })
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${url}/sitemap.xml\n` })
      },
    },
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
}))
