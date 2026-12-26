# Portfolio

React + Vite + TypeScript, Tailwind CSS v4, Motion, Lucide and shadcn/ui.

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/
npm run preview  # serve the production build
```

Add more UI components with `npx shadcn@latest add <name>`.

## Deploy to GitHub Pages (free for public repositories)

1. Create a GitHub repository and push this folder to its `main` branch.
2. In the repository, open Settings > Pages and set Source to **GitHub Actions**.
3. Each push to `main` then builds and publishes the site.

`base: './'` in `vite.config.ts` makes assets work under any repository name.
If you add client-side routing later, use hash-based routes, since Pages has no SPA fallback.

## Search engines

`npm run build` writes the page content into `dist/index.html`, a page for each project with a `slug`
in `src/data/content.ts`, `sitemap.xml` and `robots.txt`. The public address comes from `SITE_URL`
(set by the deploy workflow) and defaults to `https://ahtashamtariq.github.io`.

## Visitor analytics (Cloudflare Web Analytics)

Private statistics in your Cloudflare dashboard. No counter appears on the site.

1. Sign in at https://dash.cloudflare.com and open **Analytics & Logs > Web Analytics** (it may be listed as **Web Analytics**).
2. Choose **Add a site** and enter your hostname, for example `username.github.io`.
3. Open **Manage site** and copy the value of `token` from the JS snippet.
4. In the GitHub repository open **Settings > Secrets and variables > Actions > Variables** and add `CF_BEACON_TOKEN` with that value.
5. Run the deploy workflow again.

Do not paste the snippet into `index.html`; the build adds it. The token is visible in the published page, which is normal.

It reports page views, referrers, countries, browsers and devices. It does not support custom events, so views of individual projects are not counted.

## Recommendations

Quotes live in `src/data/testimonials.ts`. For a new one, put it in `testimonials.local.ts` (preview only, ignored by git) until the person agrees.
