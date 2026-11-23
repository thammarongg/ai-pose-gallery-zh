// Cloudflare Pages Function / Worker: /api/proxy
// Works around browser CORS limits on the official Alibaba Cloud Model Studio (DashScope) and ByteDance Volcengine Ark APIs in production
// Only allowlisted upstream origins are forwarded; extend the list with the PROXY_ALLOWED_ORIGINS env var (comma/space/newline separated).

export interface ProxyEnv {
  /**
   * Optional env var: upstream origins allowed through /api/proxy (separate multiple rules with commas, semicolons, or whitespace).
   * Supported:
   * - Exact origin: `https://api.openai.com`
   * - Wildcard subdomain: `https://*.openai.com`, `https://*.volces.com`
   * - Allow all: `*`
   */
  PROXY_ALLOWED_ORIGINS?: string
}

/**
 * Upstream origin rules allowed by default.
 */
const DEFAULT_ALLOWED_ORIGINS = [
  'https://dashscope.aliyuncs.com', // Alibaba Cloud Model Studio / Qwen
  'https://ark.cn-beijing.volces.com', // Volcengine Ark / Doubao
  'https://generativelanguage.googleapis.com', // Google Gemini
  'https://api.openai.com', // OpenAI
  'https://api.pixai.art', // PixAI
]

function matchOriginRule(target: URL, rawRule: string): boolean {
  const rule = rawRule.trim()
  if (!rule) return false
  if (rule === '*') return true

  // Wildcard subdomains are supported, e.g. https://*.openai.com or *.openai.com
  const wildcardMatch = rule.match(/^(?:(https?):\/\/)?\*\.([a-z0-9.-]+)(?::(\d+))?(?:\/.*)?$/i)
  if (wildcardMatch) {
    const [, proto, baseHost, port] = wildcardMatch
    if (proto && `${proto.toLowerCase()}:` !== target.protocol) return false
    if ((port || '') !== target.port) return false
    const host = target.hostname.toLowerCase()
    const suffix = `.${baseHost.toLowerCase().replace(/^\.+|\.+$/g, '')}`
    return host.endsWith(suffix) && host.length > suffix.length
  }

  // Exact origin match
  try {
    const parsed = new URL(rule.includes('://') ? rule : `https://${rule}`)
    return parsed.origin === target.origin
  } catch {
    return false
  }
}

function isOriginAllowed(target: URL, envRaw?: string): boolean {
  const extraRules =
    envRaw && typeof envRaw === 'string'
      ? envRaw
          .split(/[\s,;]+/)
          .map((s) => s.trim())
          .filter(Boolean)
      : []
  const allRules = [...DEFAULT_ALLOWED_ORIGINS, ...extraRules]
  return allRules.some((rule) => matchOriginRule(target, rule))
}

/** Request body limit per forward: 10 MiB is enough for image APIs carrying base64 images. */
const MAX_BODY_BYTES = 10 * 1024 * 1024

class BodyTooLargeError extends Error {}

const jsonResponse = (status: number, message: string) =>
  new Response(JSON.stringify({ error: { message } }), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  })

/**
 * Count the request body size while streaming and abort once over the limit.
 * Browsers usually send content-length; this is a fallback for chunked uploads.
 */
const limitBodySize = (body: ReadableStream<Uint8Array> | null, limit: number) => {
  if (!body) return null
  let received = 0
  return body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        received += chunk.byteLength
        if (received > limit) {
          controller.error(new BodyTooLargeError())
          return
        }
        controller.enqueue(chunk)
      },
    }),
  )
}

export const handleProxy = async (context: { request: Request; env?: ProxyEnv }) => {
  const { request, env } = context
  if (!['POST', 'GET'].includes(request.method)) return jsonResponse(405, 'Method Not Allowed')

  const targetUrl = request.headers.get('x-target-url')
  if (!targetUrl) return jsonResponse(400, 'Missing x-target-url header')

  let target: URL
  try {
    target = new URL(targetUrl)
  } catch {
    return jsonResponse(400, 'Invalid x-target-url header')
  }

  // Only allow https upstreams on the allowlist (including PROXY_ALLOWED_ORIGINS); reject everything else
  if (target.username || target.password || target.protocol !== 'https:' || !isOriginAllowed(target, env?.PROXY_ALLOWED_ORIGINS)) {
    return jsonResponse(403, 'Target origin not allowed')
  }

  const declaredLength = Number(request.headers.get('content-length') ?? '0')
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return jsonResponse(413, `Request body exceeds ${MAX_BODY_BYTES} bytes`)
  }

  const forwardHeaders = new Headers()
  for (const key of ['content-type', 'authorization', 'x-goog-api-key', 'x-dashscope-async']) {
    const val = request.headers.get(key)
    if (val) forwardHeaders.set(key, val)
  }

  try {
    const limited = request.method === 'GET' ? null : limitBodySize(request.body, MAX_BODY_BYTES)
    // Workers derives Content-Length from fixed-length values (never a generic stream).
    // Bound reads before buffering so chunked uploads cannot exhaust memory.
    const body = target.origin === 'https://api.pixai.art' && limited
      ? new Uint8Array(await new Response(limited).arrayBuffer())
      : limited
    const upstream = await fetch(target.toString(), {
      method: request.method,
      headers: forwardHeaders,
      body,
      redirect: 'manual',
      ...(body instanceof ReadableStream ? { duplex: 'half' } : {}),
    } as RequestInit)
    if (upstream.status >= 300 && upstream.status < 400) {
      await upstream.body?.cancel()
      return jsonResponse(502, 'Upstream redirect blocked')
    }
    return new Response(upstream.body, {
      status: upstream.status,
      headers: {
        'Content-Type': upstream.headers.get('content-type') || 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        ...(upstream.headers.has('retry-after') ? { 'Retry-After': upstream.headers.get('retry-after')! } : {}),
      },
    })
  } catch (err) {
    if (err instanceof BodyTooLargeError) {
      return jsonResponse(413, `Request body exceeds ${MAX_BODY_BYTES} bytes`)
    }
    return jsonResponse(502, err instanceof Error ? err.message : 'Upstream proxy error')
  }
}

export const onRequestPost = handleProxy
export const onRequestGet = handleProxy
