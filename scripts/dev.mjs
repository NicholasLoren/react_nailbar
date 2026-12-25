// Local preview: builds, serves dist/ the way Netlify does, and rebuilds when
// anything in src/ or public/ changes. Refresh the browser to see changes.
//   npm run dev              → build + watch
//   npm run preview          → serve the existing dist/ only
import { createReadStream, existsSync, statSync, watch } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const DIST = join(ROOT, 'dist')
let port = Number(process.env.PORT) || 5173
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.xml': 'application/xml', '.txt': 'text/plain',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp4': 'video/mp4',
}
const build = () => spawnSync(process.execPath, [join(ROOT, 'scripts/build.mjs')], { stdio: 'inherit' })

if (!process.argv.includes('--no-build')) {
  build()
  let timer
  for (const dir of ['src', 'public']) {
    watch(join(ROOT, dir), { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(build, 200) })
  }
}

const server = createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost')
  if (pathname !== '/' && pathname.endsWith('/')) return res.writeHead(301, { location: pathname.slice(0, -1) }).end()
  const path = join(DIST, normalize(decodeURIComponent(pathname)))
  const found = [path, `${path}.html`, join(path, 'index.html')].find((f) => existsSync(f) && statSync(f).isFile())
  const file = found || join(DIST, '404.html')
  const { size } = statSync(file)
  const headers = { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'accept-ranges': 'bytes' }
  const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '') // Safari needs ranges to play video
  if (range && found) {
    const start = Number(range[1])
    const end = Math.min(range[2] ? Number(range[2]) : size - 1, size - 1)
    if (start > end) return res.writeHead(416, { 'content-range': `bytes */${size}` }).end()
    res.writeHead(206, { ...headers, 'content-range': `bytes ${start}-${end}/${size}`, 'content-length': end - start + 1 })
    return createReadStream(file, { start, end }).pipe(res)
  }
  res.writeHead(found ? 200 : 404, { ...headers, 'content-length': size })
  createReadStream(file).pipe(res)
})

// Another project may already be using the port: move on to the next free one.
server.on('error', (err) => {
  if (err.code !== 'EADDRINUSE' || process.env.PORT) throw err
  console.log(`Port ${port} is in use, trying ${port + 1}...`)
  server.listen(++port)
})
server.on('listening', () => console.log(`\n  Preview: http://localhost:${port}\n`))
server.listen(port)
