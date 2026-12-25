// Builds the whole site into dist/ as plain HTML, CSS and JavaScript.
//
//   src/templates + src/data  → one finished HTML file per page (Nunjucks)
//   src/css/site.css          → written into each page (Tailwind, only used classes)
//   src/js/main.js            → /assets/main-<hash>.js  (minified)
//   public/                   → copied as is, plus resized copies of every photo
//
// Also writes 404.html and sitemap.xml.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import nunjucks from 'nunjucks'
import sharp from 'sharp'
import esbuild from 'esbuild'
import postcss from 'postcss'
import tailwind from 'tailwindcss'
import autoprefixer from 'autoprefixer'
import tailwindConfig from '../tailwind.config.js'
import { pageSeo, SITE_URL, DEFAULT_IMAGE, getFullTitle, getSchemas } from '../src/data/seo.js'
import { services, servicePath, getHero } from '../src/data/services.js'
import { galleryItems, galleryFilters, instagramGrid } from '../src/data/gallery.js'
import { videoClips, getClip } from '../src/data/videos.js'
import { icons } from '../src/data/icons.js'
import * as site from '../src/data/site.js'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const DIST = join(ROOT, 'dist')
const PUBLIC = join(ROOT, 'public')
const started = Date.now()

const write = (file, data) => {
  const path = join(DIST, file)
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, data)
}
// Content hash in the file name, so netlify.toml can cache /assets forever
const writeHashed = (name, ext, data) => {
  const url = `/assets/${name}-${createHash('sha256').update(data).digest('hex').slice(0, 10)}.${ext}`
  write(url, data)
  return url
}

rmSync(DIST, { recursive: true, force: true })
cpSync(PUBLIC, DIST, { recursive: true })

// ── Images ──────────────────────────────────────────────────────────────────
// Every photo and video poster gets smaller copies, so phones download a phone-
// sized file. Results are cached in node_modules/.cache, which Netlify keeps
// between deploys.
const WIDTHS = [160, 320, 400, 480, 640, 720, 800, 1080]
const CACHE = join(ROOT, 'node_modules/.cache/nailbar-images')
mkdirSync(CACHE, { recursive: true })

const images = {} // '/images/x.webp' → { width, height, sources: [[width, url], …] }
async function addImage(src) {
  const file = readFileSync(join(PUBLIC, src))
  const { width, height } = await sharp(file).metadata()
  const key = createHash('sha256').update(file).digest('hex').slice(0, 16)
  const sources = await Promise.all(WIDTHS.filter((w) => w < width).map(async (w) => {
    const cached = join(CACHE, `${key}-${w}.webp`)
    if (!existsSync(cached)) await sharp(file).resize(w).webp({ quality: 74, effort: 5 }).toFile(cached)
    const url = src.replace(/^\/(\w+)\/(.+)\.webp$/, `/$1/sized/$2-${w}.webp`)
    write(url, readFileSync(cached))
    return [w, url]
  }))
  if (width <= WIDTHS.at(-1)) sources.push([width, src])
  images[src] = { width, height, sources }
}
await Promise.all(['images', 'videos'].flatMap((dir) =>
  readdirSync(join(PUBLIC, dir)).filter((f) => f.endsWith('.webp')).map((f) => addImage(`/${dir}/${f}`))))

const logo = join(PUBLIC, 'images/nailbar_logo.png')
write('images/icon-96.png', await sharp(logo).resize(96).png({ palette: true }).toBuffer())
write('images/apple-touch-icon.png', await sharp(logo).resize(180).flatten({ background: '#fff' }).png({ palette: true }).toBuffer())

// ── Assets ──────────────────────────────────────────────────────────────────
const font = (pkg, file) => readFileSync(join(ROOT, `node_modules/@fontsource-variable/${pkg}/files/${file}.woff2`))
const assets = {
  fontDisplay: writeHashed('cormorant-garamond', 'woff2', font('cormorant-garamond', 'cormorant-garamond-latin-wght-normal')),
  fontBody: writeHashed('inter', 'woff2', font('inter', 'inter-latin-wght-normal')),
}

if (existsSync(join(ROOT, '.env'))) process.loadEnvFile(join(ROOT, '.env'))
const define = {}
for (const name of ['SERVICE_ID', 'TEMPLATE_ID', 'PUBLIC_KEY']) {
  const value = process.env[`VITE_EMAILJS_${name}`]
  // Better a failed deploy (the old site stays up) than a live booking form that can't send
  if (!value && process.env.NETLIFY) throw new Error(`VITE_EMAILJS_${name} is not set in Netlify's environment variables`)
  if (!value) console.warn(`! VITE_EMAILJS_${name} is not set: the booking form will not send`)
  define[`__EMAILJS_${name}__`] = JSON.stringify(value || '')
}
const js = await esbuild.build({
  entryPoints: [join(ROOT, 'src/js/main.js')], bundle: true, minify: true, format: 'iife', target: 'es2021', define, write: false,
})
assets.js = writeHashed('main', 'js', js.outputFiles[0].contents)

// ── Templates ───────────────────────────────────────────────────────────────
const env = new nunjucks.Environment(new nunjucks.FileSystemLoader(join(ROOT, 'src/templates'), { noCache: true }), {
  autoescape: true, throwOnUndefined: false, trimBlocks: true, lstripBlocks: true,
})
const safe = (html) => new nunjucks.runtime.SafeString(html)
const esc = (s) => nunjucks.lib.escape(String(s))
// Nunjucks passes keyword arguments as a trailing object
const splitKwargs = (args) => (args.at(-1)?.__keywords ? [args.slice(0, -1), args.at(-1)] : [args, {}])

env.addGlobal('icon', (name, cls = '', strokeWidth = 1.5) => {
  const { type, box = 24, paths } = icons[name]
  const attrs = type === 'fill'
    ? 'fill="currentColor"'
    : `fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"`
  return safe(`<svg class="${esc(cls)}" viewBox="0 0 ${box} ${box}" ${attrs} aria-hidden="true">${paths.map((d) => `<path d="${d}"/>`).join('')}</svg>`)
})

// img(src, alt, sizes, class, ar=…, eager=…, priority=…)
// `sizes` is the width of the box the photo fills and `ar` that box's
// width ÷ height. A photo wider than its box is cropped (object-cover), so it
// is really drawn wider than the box; `sizes` is scaled up to match.
env.addGlobal('img', (...args) => {
  const [[src, alt, sizes, cls = ''], { ar, eager, priority }] = splitKwargs(args)
  const image = images[src]
  if (!image) throw new Error(`img(): no such photo: ${src}`)
  const crop = ar ? image.width / image.height / ar : 1
  const scaled = crop > 1.05 ? sizes.replace(/([\d.]+)(px|vw)(?=,|$)/g, (_, n, unit) => `${Math.round(n * crop)}${unit}`) : sizes
  return safe(`<img src="${src}" srcset="${image.sources.map(([w, url]) => `${url} ${w}w`).join(', ')}" sizes="${scaled}"`
    + ` width="${image.width}" height="${image.height}" alt="${esc(alt)}" class="${esc(cls)}"`
    + `${eager ? '' : ' loading="lazy"'}${priority ? ' fetchpriority="high"' : ''} decoding="async">`)
})

// The best description we have of a photo, wherever it is used
const alts = Object.fromEntries([
  ...galleryItems.map((g) => [g.image, g.title]),
  ...services.flatMap((s) => [...s.page.gallery, ...(s.page.hero ? [s.page.hero] : [])].map((g) => [g.src, g.alt])),
  ...Object.entries(site.extraAlts),
])
env.addGlobal('altFor', (src, fallback) => {
  if (!alts[src] && !fallback) throw new Error(`No alt text for ${src}: add it to extraAlts in src/data/site.js`)
  return alts[src] || fallback
})
env.addGlobal('isActive', (to, path) => (to === '/' ? path === '/' : path.startsWith(to)))
env.addGlobal('jsonLd', (data) => safe(JSON.stringify(data).replace(/</g, '\\u003c')))
env.addGlobal('servicePath', servicePath)
env.addGlobal('getHero', getHero)

const shared = {
  site, services, galleryItems, instagramGrid, videoClips, assets,
  // Filters with no photos yet stay hidden
  galleryFilters: galleryFilters.filter(({ key }) => key === 'all' || galleryItems.some((g) => g.category === key)),
  year: new Date().getFullYear(),
}
const pageTemplates = { '/': 'home', '/about': 'about', '/services': 'services', '/gallery': 'gallery', '/contact': 'contact' }

const pages = {} // output file(s) → html
const seo = {}
for (const [path, meta] of Object.entries(pageSeo)) {
  const svc = services.find((s) => servicePath(s) === path)
  const template = svc ? 'service' : pageTemplates[path]
  const ogUrl = meta.image || DEFAULT_IMAGE
  const og = await sharp(join(PUBLIC, ogUrl.replace(SITE_URL, ''))).metadata()
  const html = env.render(`pages/${template}.html`, {
    ...shared,
    path,
    meta,
    url: `${SITE_URL}${path}`,
    fullTitle: getFullTitle(meta.title),
    ogImage: { url: ogUrl, width: og.width, height: og.height },
    schemas: getSchemas(path, meta),
    ...(svc && { svc, clip: svc.page.video && getClip(svc.page.video), hero: getHero(svc), others: services.filter((s) => s !== svc) }),
  })
  // Both files, so /about serves directly and /about/ redirects to it on Netlify
  pages[path] = { html, files: path === '/' ? ['index.html'] : [`${path}.html`, `${path}/index.html`] }
  seo[path] = { template, image: ogUrl }
}
pages['404'] = {
  html: env.render('pages/404.html', { ...shared, path: '', notFound: true, fullTitle: getFullTitle('Page Not Found') }),
  files: ['404.html'],
}

// ── CSS, then write the pages ───────────────────────────────────────────────
const css = await postcss([
  tailwind({
    ...tailwindConfig,
    content: [
      ...Object.values(pages).map(({ html }) => ({ raw: html, extension: 'html' })),
      join(ROOT, 'src/js/main.js'),
    ],
  }),
  autoprefixer(),
]).process(
  readFileSync(join(ROOT, 'src/css/site.css'), 'utf8').replace('__FONT_DISPLAY__', assets.fontDisplay).replace('__FONT_BODY__', assets.fontBody),
  { from: undefined },
)
const minCss = await esbuild.transform(css.css, { loader: 'css', minify: true, target: ['chrome100', 'safari15', 'firefox100'] })
const styles = minCss.code.trim()

for (const { html, files } of Object.values(pages)) {
  // Inside the page, the CSS (about 7 KB compressed) needs no second request before the first paint
  const out = html.replace(/^\s+/gm, '').replace(/\n{2,}/g, '\n').replace('__CSS__', () => styles)
  for (const file of files) write(file, out)
}

// ── Sitemap ─────────────────────────────────────────────────────────────────
// lastmod is when the page's own content last changed in git. Google ignores
// lastmod on sites where it moves on every deploy.
const dataFor = {
  home: ['src/data/site.js'], about: ['src/data/site.js'], contact: ['src/data/site.js'],
  services: ['src/data/services.js'], service: ['src/data/services.js'], gallery: ['src/data/gallery.js', 'src/data/videos.js'],
}
const lastmod = (template) => {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', `src/templates/pages/${template}.html`, ...dataFor[template]], { cwd: ROOT, encoding: 'utf8' }).trim()
  } catch { return '' }
}
const xml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${Object.entries(seo).map(([path, { template, image }]) => {
    const svc = services.find((s) => servicePath(s) === path)
    const photos = path === '/gallery' ? galleryItems.map((g) => SITE_URL + g.image)
      : svc?.page.gallery.length ? svc.page.gallery.map((g) => SITE_URL + g.src) : [image]
    const date = lastmod(template)
    return `  <url>
    <loc>${SITE_URL}${path}</loc>${date && `\n    <lastmod>${date}</lastmod>`}
${photos.map((p) => `    <image:image><image:loc>${xml(p)}</image:loc></image:image>`).join('\n')}
  </url>`
  }).join('\n')}
</urlset>
`)

const kb = (url) => `${(statSync(join(DIST, url)).size / 1024).toFixed(1)} KB`
console.log(`Built ${Object.keys(seo).length} pages + 404 + sitemap in ${((Date.now() - started) / 1000).toFixed(1)}s (CSS ${(styles.length / 1024).toFixed(1)} KB, JS ${kb(assets.js)})`)
