import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const root = path.dirname(fileURLToPath(import.meta.url))

function contentType(file: string) {
  switch (path.extname(file).toLowerCase()) {
    case '.svg':
      return 'image/svg+xml'
    case '.png':
      return 'image/png'
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg'
    case '.ico':
      return 'image/x-icon'
    case '.webp':
      return 'image/webp'
    case '.mp4':
      return 'video/mp4'
    case '.txt':
      return 'text/plain; charset=utf-8'
    default:
      return 'application/octet-stream'
  }
}

function mountFolder(urlPath: string, folder: string) {
  const base = path.resolve(root, folder)
  return (req: { url?: string }, res: { setHeader: (name: string, value: string) => void; end: () => void }, next: () => void) => {
    const url = req.url ?? ''
    const query = url.split('?')[1] ?? ''
    if (query.includes('import') || query.includes('raw')) return next()
    const raw = url.split('?')[0] ?? ''
    if (raw !== urlPath && !raw.startsWith(`${urlPath}/`)) return next()
    const rel = decodeURIComponent(raw.slice(urlPath.length)).replace(/^[/\\]+/, '')
    const file = path.resolve(base, rel)
    if (file !== base && !file.startsWith(base + path.sep)) return next()
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return next()
    res.setHeader('Content-Type', contentType(file))
    fs.createReadStream(file).pipe(res as unknown as NodeJS.WritableStream)
  }
}

function serveLlmsTxt() {
  const file = path.resolve(root, 'llms.txt')
  return (req: { url?: string }, res: { setHeader: (name: string, value: string) => void; end: () => void }, next: () => void) => {
    const raw = (req.url ?? '').split('?')[0]
    if (raw !== '/llms.txt') return next()
    if (!fs.existsSync(file)) return next()
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    fs.createReadStream(file).pipe(res as unknown as NodeJS.WritableStream)
  }
}

function brandAssets(): Plugin {
  return {
    name: 'brand-assets',
    configureServer(server) {
      server.middlewares.use(serveLlmsTxt())
      server.middlewares.use(mountFolder('/brand', 'brand'))
      server.middlewares.use(mountFolder('/assets', 'assets'))
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveLlmsTxt())
      server.middlewares.use(mountFolder('/brand', 'brand'))
      server.middlewares.use(mountFolder('/assets', 'assets'))
    },
    closeBundle() {
      const dist = path.resolve(root, 'dist')
      fs.cpSync(path.resolve(root, 'brand'), path.join(dist, 'brand'), { recursive: true })
      fs.cpSync(path.resolve(root, 'assets'), path.join(dist, 'assets'), { recursive: true })
      fs.copyFileSync(path.resolve(root, 'llms.txt'), path.join(dist, 'llms.txt'))
    },
  }
}

export default defineConfig({
  plugins: [react(), brandAssets()],
})
