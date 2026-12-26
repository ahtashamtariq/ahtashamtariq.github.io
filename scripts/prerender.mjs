// After the build: puts the page content into dist/index.html, writes one page per
// case study, and then the sitemap and robots.txt. Run by "npm run build".
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { caseStudies, renderHome } from '../dist-ssr/entry-server.js'

const dist = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', dist), 'utf8')

const empty = '<div id="root"></div>'
if (!template.includes(empty)) throw new Error('index.html has no empty #root to fill')
// A function, so that "$" in the content is not read as a replacement pattern.
await writeFile(new URL('index.html', dist), template.replace(empty, () => `<div id="root">${renderHome()}</div>`))

// The address the build used, read back from the canonical tag.
const site = template.match(/<link rel="canonical" href="([^"]+)\/"/)[1]
const styles = [...template.matchAll(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)"/g)].map((m) => m[1])
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

for (const page of caseStudies) {
  const url = `${site}/projects/${page.slug}/`
  const title = `${page.name} Case Study | ${page.author}`
  const description = `${page.description} A case study by ${page.author}.`
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url, url, name: title, description, author: { '@type': 'Person', '@id': `${site}/#person`, name: page.author, url: `${site}/` } },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: page.author, item: `${site}/` },
          { '@type': 'ListItem', position: 2, name: `${page.name} case study`, item: url },
        ],
      },
    ],
  }
  const html = `<!doctype html>
<html class="dark" lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}" />
    <link rel="canonical" href="${url}" />
    <link rel="icon" type="image/svg+xml" href="../../favicon.svg" />
    <meta name="theme-color" content="#151312" />
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${site}/${page.image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>
${styles.map((href) => `    <link rel="stylesheet" href="../../${href}" />`).join('\n')}
  </head>
  <body>
    ${page.html}
  </body>
</html>
`
  const folder = new URL(`projects/${page.slug}/`, dist)
  await mkdir(folder, { recursive: true })
  await writeFile(new URL('index.html', folder), html)
}

const pages = [`${site}/`, ...caseStudies.map((page) => `${site}/projects/${page.slug}/`)]
await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n')}\n</urlset>\n`)
await writeFile(new URL('robots.txt', dist), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`)
await rm(new URL('../dist-ssr/', import.meta.url), { recursive: true, force: true })
console.log(`Prerendered ${pages.length} pages for ${site}`)
