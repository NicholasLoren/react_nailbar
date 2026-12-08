// Post-build step: turns the Vite SPA into fully prerendered static pages.
//
// For every route in src/data/seo.js it writes an HTML file containing:
//   • the full page body, rendered by React (dist-server/entry-server.js), so
//     search engines and AI crawlers read the real content without running JS
//   • that page's own <title>, description, canonical, OG/Twitter tags
//   • JSON-LD: site-wide WebSite + NailSalon graph, a WebPage node and breadcrumbs
// plus a 404.html (served by Netlify with a real 404 status) and sitemap.xml.
//
// In the browser, main.jsx hydrates this HTML, so visitors still get the full
// interactive app.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import {
  pageSeo, SITE_URL, DEFAULT_IMAGE, getFullTitle, getBreadcrumbSchema, getPageSchema, getVideoSchema, getServiceSchema, siteSchema,
} from '../src/data/seo.js'
import { galleryItems } from '../src/data/gallery.js'

const distDir = fileURLToPath(new URL('../dist/', import.meta.url))
const serverDir = fileURLToPath(new URL('../dist-server/', import.meta.url))
const { render } = await import(pathToFileURL(`${serverDir}entry-server.js`).href)
const baseHtml = readFileSync(`${distDir}index.html`, 'utf-8')

const escapeAttr = (str) =>
  String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// JSON-LD inside <script>: escape "<" so text can never close the tag early.
const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

function replaceTag(html, regex, replacement, label) {
  if (!regex.test(html)) throw new Error(`prerender: could not find tag to replace (${label})`)
  return html.replace(regex, () => replacement)
}

function injectBody(html, appHtml) {
  return replaceTag(html, /<div id="root"><\/div>/, `<div id="root">${appHtml}</div>`, 'root')
}

function buildHtml(path, meta) {
  const fullTitle = getFullTitle(meta.title)
  const url = `${SITE_URL}${path === '/' ? '' : path}`
  const image = meta.image || DEFAULT_IMAGE
  const imageAlt = escapeAttr(meta.imageAlt || fullTitle)
  const description = escapeAttr(meta.description)
  const schemas = [siteSchema, getPageSchema(path, meta), getBreadcrumbSchema(path, meta.title), getServiceSchema(path), getVideoSchema(path)].filter(Boolean)

  let html = baseHtml
  html = replaceTag(html, /<title>.*?<\/title>/s, `<title>${escapeAttr(fullTitle)}</title>`, 'title')
  html = replaceTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${description}" />`, 'description')
  html = replaceTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`, 'canonical')
  html = replaceTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`, 'og:url')
  html = replaceTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeAttr(fullTitle)}" />`, 'og:title')
  html = replaceTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${description}" />`, 'og:description')
  html = replaceTag(html, /<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${image}" />`, 'og:image')
  html = replaceTag(html, /<meta property="og:image:alt" content="[^"]*"\s*\/?>/, `<meta property="og:image:alt" content="${imageAlt}" />`, 'og:image:alt')
  html = replaceTag(html, /<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${escapeAttr(fullTitle)}" />`, 'twitter:title')
  html = replaceTag(html, /<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${description}" />`, 'twitter:description')
  html = replaceTag(html, /<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${image}" />`, 'twitter:image')
  html = replaceTag(html, /<meta name="twitter:image:alt" content="[^"]*"\s*\/?>/, `<meta name="twitter:image:alt" content="${imageAlt}" />`, 'twitter:image:alt')
  html = html.replace('</head>', () => `    ${schemas.map(jsonLd).join('\n    ')}\n  </head>`)
  return injectBody(html, render(path))
}

function build404() {
  let html = baseHtml
  html = replaceTag(html, /<title>.*?<\/title>/s, `<title>${escapeAttr(getFullTitle('Page Not Found'))}</title>`, 'title')
  html = replaceTag(html, /<meta name="robots" content="[^"]*"\s*\/?>/, '<meta name="robots" content="noindex, follow" />', 'robots')
  // A 404 has no canonical URL of its own.
  html = replaceTag(html, /\s*<link rel="canonical" href="[^"]*"\s*\/?>/, '', 'canonical')
  // Served for *any* unknown URL, so the client can't hydrate it against a
  // matching route: data-fresh tells main.jsx to render from scratch.
  html = replaceTag(html, /<div id="root"><\/div>/, '<div id="root" data-fresh></div>', 'root (404)')
  return html.replace('<div id="root" data-fresh></div>', () => `<div id="root" data-fresh>${render('/__not-found__')}</div>`)
}

function buildSitemap() {
  const today = new Date().toISOString().split('T')[0]
  const priority = { '/': '1.0', '/services': '0.9', '/contact': '0.9', '/gallery': '0.8', '/about': '0.7' }
  // Service landing pages default to 0.8 (see below)
  const imagesFor = {
    '/': [DEFAULT_IMAGE],
    '/gallery': galleryItems.map((g) => `${SITE_URL}${g.image}`),
  }
  const urls = Object.keys(pageSeo).map((path) => {
    const images = (imagesFor[path] || [pageSeo[path].image].filter(Boolean))
      .map((src) => `\n    <image:image><image:loc>${src}</image:loc></image:image>`)
      .join('')
    return `  <url>
    <loc>${SITE_URL}${path === '/' ? '/' : path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority[path] || (path.startsWith('/services/') ? '0.8' : '0.7')}</priority>${images}
  </url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`
}

for (const [path, meta] of Object.entries(pageSeo)) {
  const html = buildHtml(path, meta)
  if (path === '/') {
    writeFileSync(`${distDir}index.html`, html)
  } else {
    const slug = path.replace(/^\//, '')
    // Both /gallery and /gallery/ resolve to a static file on Netlify, so
    // neither falls through to the 404 page or a redirect. Nested routes
    // (/services/manicures) live under their parent's folder.
    mkdirSync(`${distDir}${slug}/`, { recursive: true })
    writeFileSync(`${distDir}${slug}.html`, html)
    writeFileSync(`${distDir}${slug}/index.html`, html)
  }
}
writeFileSync(`${distDir}404.html`, build404())
writeFileSync(`${distDir}sitemap.xml`, buildSitemap())
rmSync(serverDir, { recursive: true, force: true })

console.log(`prerender: wrote ${Object.keys(pageSeo).length} pages + 404.html + sitemap.xml`)
