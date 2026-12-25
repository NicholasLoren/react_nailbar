// Runs after every build. Fails it (so Netlify keeps the previous deploy live)
// if a page can't be reached, a link or file is broken, or SEO basics are missing.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const DIST = fileURLToPath(new URL('../dist', import.meta.url))
const SITE = 'https://thenailbarug.com'
const errors = []
const isFile = (p) => existsSync(p) && statSync(p).isFile()
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1])
const unescape = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")

const urls = all(readFileSync(join(DIST, 'sitemap.xml'), 'utf8'), /<loc>(.*?)<\/loc>/g).map((u) => u.replace(SITE, ''))
const fileFor = (path) => (path === '/' ? '/index.html' : `${path}.html`)
const read = (path) => readFileSync(join(DIST, fileFor(path)), 'utf8')

// Every built page must be in the sitemap
for (const f of readdirSync(DIST, { recursive: true })) {
  if (!f.endsWith('.html') || f === '404.html' || f.endsWith('index.html')) continue
  if (!urls.includes(`/${f.slice(0, -5)}`)) errors.push(`/${f}: built but missing from sitemap.xml`)
}

const seen = { title: {}, description: {} }
const linksTo = {}
for (const path of [...urls, '/404']) {
  if (!isFile(join(DIST, fileFor(path)))) { errors.push(`${path}: in the sitemap but not built`); continue }
  const html = read(path)
  const fail = (msg) => errors.push(`${path}: ${msg}`)
  const one = (name, re) => {
    const found = all(html, re)
    if (found.length !== 1) fail(`expected one ${name}, found ${found.length}`)
    return unescape(found[0] || '')
  }

  one('<h1>', /<h1[\s>]([\s\S]*?)<\/h1>/g)
  const title = one('<title>', /<title>(.*?)<\/title>/g)
  if (path !== '/404') {
    const description = one('meta description', /<meta name="description" content="(.*?)"/g)
    if (title.length > 65) fail(`title is ${title.length} characters (max 65)`)
    if (description.length < 70 || description.length > 170) fail(`description is ${description.length} characters (70–170)`)
    if (one('canonical', /<link rel="canonical" href="(.*?)"/g) !== SITE + path) fail('canonical does not match its URL')
    if (/name="robots" content="[^"]*noindex/.test(html)) fail('is set to noindex')
    for (const [key, value] of Object.entries({ title, description })) {
      if (seen[key][value]) fail(`same ${key} as ${seen[key][value]}`)
      seen[key][value] = path
    }
  }

  for (const block of all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(block) } catch { fail('invalid structured data') }
  }
  for (const tag of html.match(/<img [^>]*>/g) || []) {
    if (!/ alt="/.test(tag) || !/ width="/.test(tag)) fail(`img without alt or size: ${tag.slice(0, 80)}`)
  }

  const files = [
    ...all(html, /(?:src|href|poster)="(\/[^"]*)"/g),
    ...all(html, /srcset="([^"]*)"/g).flatMap((s) => s.split(', ').map((x) => x.split(' ')[0])),
    ...all(html, new RegExp(`"(${SITE}/(?:images|videos)/[^"]*)"`, 'g')).map((u) => u.replace(SITE, '')),
  ]
  for (const ref of new Set(files)) {
    const [target, hash] = unescape(ref).split('?')[0].split('#')
    if (isFile(join(DIST, target))) continue
    if (!urls.includes(target)) { fail(`broken link: ${ref}`); continue }
    if (hash && !read(target).includes(`id="${hash}"`)) fail(`link to missing section: ${ref}`)
    if (path !== '/404' && target !== path) (linksTo[target] ??= new Set()).add(path)
  }
}

for (const path of urls) if (!linksTo[path]) errors.push(`${path}: no other page links to it`)

if (errors.length) {
  console.error(`\n✗ ${errors.length} problem(s):\n${errors.map((e) => `  ${e}`).join('\n')}`)
  process.exit(1)
}
console.log(`✓ Checked ${urls.length} pages: all reachable, no broken links, SEO tags complete`)
