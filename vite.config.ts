import fs from 'node:fs'
import { handleProxy as forwardProxy } from './functions/api/proxy.ts'
import path from 'node:path'
import { Readable } from 'node:stream'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const MIME: Record<string, string> = {
  '.json': 'application/json; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
}

// Deploy domain is configured at build time, never hard-coded: SITE_URL=https://example.com bash scripts/build.sh
// Without SITE_URL the build omits canonical/og:url/absolute og:image and the sitemap; robots.txt is always generated.
function siteUrl(): string {
  const raw = (process.env.SITE_URL || '').trim()
  if (!raw) return ''
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    throw new Error(`SITE_URL is not a valid URL: ${raw}`)
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error(`SITE_URL must be http(s): ${raw}`)
  return url.origin + url.pathname.replace(/\/+$/, '') + '/'
}

const escapeAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function robotsTxt(base: string): string {
  return `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${base}sitemap.xml\n` : ''}`
}

function sitemapXml(base: string): string {
  const lastmod = new Date().toISOString().slice(0, 10)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${base}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`
}

function siteMetaPlugin(): Plugin {
  const base = siteUrl()
  const serveGenerated = (req: any, res: any, next: any) => {
    const p = (req.url || '').split('?')[0]
    if (p === '/robots.txt' || (p === '/sitemap.xml' && base)) {
      res.setHeader('Content-Type', p === '/robots.txt' ? 'text/plain; charset=utf-8' : 'application/xml; charset=utf-8')
      res.end(p === '/robots.txt' ? robotsTxt(base) : sitemapXml(base))
      return
    }
    next()
  }
  return {
    name: 'site-meta-plugin',
    transformIndexHtml(html) {
      const marker = /<!-- site-url-meta:[^>]*-->\n?/
      if (!base) return html.replace(marker, '')
      const b = escapeAttr(base)
      const tags = [
        `<link rel="canonical" href="${b}">`,
        `<link rel="sitemap" type="application/xml" href="/sitemap.xml">`,
        `<meta property="og:url" content="${b}">`,
        `<meta property="og:image" content="${b}og-cover.jpg">`,
        `<meta name="twitter:image" content="${b}og-cover.jpg">`,
      ].join('\n')
      return html.replace(marker, tags + '\n')
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt(base) })
      if (base) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml(base) })
    },
    configureServer(server) {
      server.middlewares.use(serveGenerated)
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveGenerated)
    },
  }
}

// During dev and preview:
// 1. Serve data/, thumbs/, img/ straight from the repo root to avoid copying 6.8 GB of assets
// 2. Provide a same-origin /api/proxy forwarder to work around browser CORS limits on the official DashScope (Qwen) / Volcengine Ark (Doubao) APIs
function localAssetsAndProxyPlugin(): Plugin {
  const rootDir = import.meta.dirname
  const prefixes = ['/data/', '/thumbs/', '/img/', '/og-cover.jpg']

  const handleProxy = async (req: any, res: any) => {
    try {
      const method = req.method || 'POST'
      const headers = new Headers()
      for (const [key, value] of Object.entries(req.headers)) {
        if (typeof value === 'string') headers.set(key, value)
      }
      // Share production validation, body limits, redirects and response headers.
      const body = method === 'GET' || method === 'HEAD' ? undefined : Readable.toWeb(req) as ReadableStream<Uint8Array>
      const request = new Request('http://localhost/api/proxy', {
        method, headers, body, ...(body ? { duplex: 'half' } : {}),
      } as RequestInit)
      const upstream = await forwardProxy({ request, env: { PROXY_ALLOWED_ORIGINS: process.env.PROXY_ALLOWED_ORIGINS } })
      res.statusCode = upstream.status
      upstream.headers.forEach((value, key) => res.setHeader(key, value))
      res.end(Buffer.from(await upstream.arrayBuffer()))
    } catch (err: any) {
      res.statusCode = 502
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.end(JSON.stringify({ error: { message: err?.message || 'Proxy request failed' } }))
    }
  }

  const serve = (req: any, res: any, next: any) => {
    const rawUrl = (req.url || '').split('?')[0]
    if (rawUrl === '/api/proxy') {
      void handleProxy(req, res)
      return
    }
    const decoded = decodeURIComponent(rawUrl)
    if (!prefixes.some((p) => decoded === p || decoded.startsWith(p))) {
      return next()
    }
    const filePath = path.join(rootDir, decoded)
    if (!filePath.startsWith(rootDir + path.sep) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.statusCode = 404
      res.setHeader('Content-Type', 'text/plain; charset=utf-8')
      res.end('Asset not found')
      return
    }
    const ext = path.extname(filePath).toLowerCase()
    res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream')
    res.setHeader('Cache-Control', 'public, max-age=3600')
    fs.createReadStream(filePath).pipe(res)
  }

  return {
    name: 'local-assets-and-proxy-plugin',
    configureServer(server) {
      server.middlewares.use(serve)
    },
    configurePreviewServer(server) {
      server.middlewares.use(serve)
    },
  }
}

// Same-origin proxy for local ComfyUI: browser requests /comfy/* -> ComfyUI (Desktop default port 8000)
// This avoids changing ComfyUI's --enable-cors-header allowlist. Set the COMFYUI_URL env var to use another address.
const COMFYUI_URL = process.env.COMFYUI_URL || 'http://127.0.0.1:8000'
const comfyProxy = {
  '/comfy': {
    target: COMFYUI_URL,
    changeOrigin: true,
    ws: true,
    rewrite: (p: string) => p.replace(/^\/comfy/, '') || '/',
    configure: (proxy: any) => {
      // ComfyUI validates cross-origin requests that carry an Origin header; strip the browser Origin when proxying so it is treated as same-origin
      proxy.on('proxyReq', (proxyReq: any) => proxyReq.removeHeader('origin'))
      proxy.on('proxyReqWs', (proxyReq: any) => proxyReq.removeHeader('origin'))
    },
  },
}

export default defineConfig({
  publicDir: false,
  plugins: [
    siteMetaPlugin(),
    localAssetsAndProxyPlugin(),
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react-vendor', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'tanstack-vendor', test: /node_modules[\\/]@tanstack[\\/]/ },
            { name: 'ui-vendor', test: /node_modules[\\/](radix-ui|@radix-ui|lucide-react|sonner)[\\/]/ },
          ],
        },
      },
    },
  },
  server: {
    port: 5173,
    proxy: comfyProxy,
  },
  preview: {
    proxy: comfyProxy,
  },
})
