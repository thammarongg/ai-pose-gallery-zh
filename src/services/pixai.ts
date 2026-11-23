import type { ApiConfig, PixAiParams, RecipeState } from '@/types/gallery'
import { poseImagePath, referenceImageUrl } from '@/lib/recipeImages'
import type { GenerationProgress } from './aiGenerator'

export const PIXAI_MODEL = '2024383379556065549'
export const PIXAI_FLASH_MODEL = '2050048243034896798'
export const PIXAI_MODELS = [{ value: PIXAI_MODEL, label: 'Tsubaki.3' }, { value: PIXAI_FLASH_MODEL, label: 'Tsubaki.3 Flash' }]
export const PIXAI_BASE_URL = 'https://api.pixai.art'
export const DEFAULT_PIXAI_PARAMS: PixAiParams = { aspectRatio: '3:4', size: '1k', mode: 'default', negativePrompt: '' }
const MAX_IMAGE_BYTES = 10 * 1024 * 1024

export interface PixAiTaskHandle {
  provider: 'pixai'
  taskId: string
  baseUrl: string
  model: string
  submittedAt: number
  useProxy: boolean
}
export interface PreparedPixAiGeneration {
  provider: 'pixai'
  baseUrl: string
  payload: ReturnType<typeof pixAiPayload>
}
export class PixAiRejectedError extends Error {}
export class PixAiTerminalError extends Error {}
export class PixAiUnknownError extends Error {
  constructor() { super('[PixAI] Submission result unknown: a task may have been created and credits charged. Check your tasks on PixAI; do not resubmit.') }
}
class PixAiHttpError extends Error {
  status: number
  retryAfter: number
  constructor(status: number, message: string, retryAfter: number) {
    super(`[PixAI] HTTP ${status}: ${message}`)
    this.status = status
    this.retryAfter = retryAfter
  }
}

// This first version deliberately pins the official origin. A restored handle must
// never send the currently configured key to an arbitrary persisted endpoint.
export function pixAiBaseUrl(value: string) {
  const base = (value.trim() || PIXAI_BASE_URL).replace(/\/+$/, '')
  if (base !== PIXAI_BASE_URL) throw new Error('[PixAI] This first version only supports the official address https://api.pixai.art')
  return base
}
export function pixAiSources(recipe: RecipeState): [string, string, string] {
  if (!recipe.portrait || !recipe.costume || !recipe.pose) throw new Error('[PixAI] Provide all three reference images: portrait, costume, and pose')
  if (recipe.extraImages?.length) throw new Error('[PixAI] At most three images are supported; remove the extra reference images first')
  return [recipe.portrait.原图 || recipe.portrait.缩略图,
    recipe.costume.预览图 || recipe.costume.原图 || recipe.costume.缩略图,
    poseImagePath(recipe.pose)]
}
export function pixAiPayload(prompt: string, params: PixAiParams, mediaIds: string[], model = PIXAI_MODEL) {
  if (!PIXAI_MODELS.some((entry) => entry.value === model)) throw new Error('[PixAI] Select Tsubaki.3 or Tsubaki.3 Flash')
  if (!prompt.trim() || prompt.length > 10000) throw new Error('[PixAI] The prompt must be 1–10000 characters')
  if (mediaIds.length !== 3 || mediaIds.some((id) => !id)) throw new Error('[PixAI] Three images must be uploaded in order: portrait, costume, pose')
  if (model === PIXAI_FLASH_MODEL && params.mode !== 'default') throw new Error('[PixAI] Use the model\'s default mode with Flash')
  if (params.negativePrompt.length > 4096) throw new Error('[PixAI] The negative prompt cannot exceed 4096 characters')
  if (params.seed !== undefined && !Number.isSafeInteger(params.seed)) throw new Error('[PixAI] Seed must be a safe integer')
  return { modelVersionId: model, prompt, contextImages: mediaIds,
    aspectRatio: params.aspectRatio, size: params.size, ...(params.mode === 'default' ? {} : { mode: params.mode }),
    ...(model === PIXAI_FLASH_MODEL ? {} : { negativePrompt: params.negativePrompt }), batchSize: 1, promptHelper: 'disable',
    ...(params.seed === undefined ? {} : { seed: params.seed }) }
}

/** Identify the actual raster bytes: some CDNs serve valid images as octet-stream. */
export async function pixAiImageMime(blob: Blob): Promise<string | null> {
  const bytes = new Uint8Array(await blob.slice(0, 64).arrayBuffer())
  const ascii = (start: number, end: number) => String.fromCharCode(...bytes.slice(start, end))
  if ([137, 80, 78, 71, 13, 10, 26, 10].every((value, i) => bytes[i] === value)) return 'image/png'
  if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return 'image/jpeg'
  if (['GIF87a', 'GIF89a'].includes(ascii(0, 6))) return 'image/gif'
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return 'image/webp'
  if (ascii(4, 8) === 'ftyp' && /avif|avis/.test(ascii(8, 64))) return 'image/avif'
  return null
}

export async function preparePixAiImage(src: string, label: string, signal?: AbortSignal): Promise<Blob> {
  try {
    let response: Response
    try { response = await fetch(referenceImageUrl(src), { signal }) } catch {
      signal?.throwIfAborted()
      throw new Error('Cannot read the asset; the remote image may not allow cross-origin reads. Download it and upload it to this slot instead')
    }
    if (response.status === 404) throw new Error('The asset file does not exist. Select or upload the image again; in local dev, check that the gallery assets have been downloaded')
    if (!response.ok) throw new Error(`Asset request failed with HTTP ${response.status}`)
    if (response.headers.get('content-type')?.toLowerCase().includes('text/html')) throw new Error('The asset URL returned a web page instead of an image. Check whether the asset file is missing or the URL is wrong')
    const blob = await response.blob()
    const mime = await pixAiImageMime(blob)
    if (!mime) throw new Error('No valid PNG, JPEG, WebP, GIF, or AVIF image data was found')
    const bitmap = await createImageBitmap(blob.type === mime ? blob : blob.slice(0, blob.size, mime))
    let output = blob.type === mime ? blob : blob.slice(0, blob.size, mime)
    try {
      if (!bitmap.width || !bitmap.height) throw new Error('Invalid image dimensions')
      // AVIF can be read by browsers but is not a PixAI upload MIME; transcode it.
      if (Math.max(bitmap.width, bitmap.height) >= 4000 || mime === 'image/avif') {
        const scale = Math.min(1, 3999 / Math.max(bitmap.width, bitmap.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.max(1, Math.floor(bitmap.width * scale))
        canvas.height = Math.max(1, Math.floor(bitmap.height * scale))
        const ctx = canvas.getContext('2d')
        if (!ctx) throw new Error('Cannot process the image')
        ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
        output = await new Promise<Blob>((resolve, reject) => canvas.toBlob((value) => value ? resolve(value) : reject(new Error('Image conversion failed')), 'image/png'))
      }
    } finally { bitmap.close() }
    if (!output.size || output.size > MAX_IMAGE_BYTES) throw new Error('The image must be 10 MiB or smaller; compress it and try again')
    signal?.throwIfAborted()
    return output
  } catch (error) {
    signal?.throwIfAborted()
    throw new Error(`[PixAI] Failed to read the ${label} image: ${error instanceof Error ? error.message : 'cannot read the image'}`)
  }
}

async function request(baseUrl: string, path: string, apiKey: string, useProxy: boolean, init: RequestInit = {}) {
  pixAiBaseUrl(baseUrl)
  if (!apiKey.trim()) throw new Error('[PixAI] Configure your API key')
  const headers = new Headers(init.headers)
  headers.set('Authorization', `Bearer ${apiKey.trim()}`)
  const target = `${baseUrl}${path}`
  if (useProxy) headers.set('x-target-url', target)
  const response = await fetch(useProxy ? '/api/proxy' : target, { ...init, headers, redirect: 'error', cache: 'no-store', signal: AbortSignal.any([...(init.signal ? [init.signal] : []), AbortSignal.timeout(60000)]) })
  if (!response.ok) {
    const detail = (await response.text()).slice(0, 1500)
    const retry = response.headers.get('retry-after')
    const retryAfter = retry ? (Number.isFinite(Number(retry)) ? Number(retry) * 1000 : Date.parse(retry) - Date.now()) : 0
    throw new PixAiHttpError(response.status, detail, Math.max(0, retryAfter || 0))
  }
  return response.json()
}
const delay = (ms: number, signal?: AbortSignal) => new Promise<void>((resolve, reject) => {
  signal?.throwIfAborted()
  const abort = () => { clearTimeout(timer); reject(signal?.reason) }
  const timer = setTimeout(() => { signal?.removeEventListener('abort', abort); resolve() }, ms)
  signal?.addEventListener('abort', abort, { once: true })
})

export async function resumePixAiTask(params: {
  task: PixAiTaskHandle; apiKey: string; signal?: AbortSignal; onProgress?: (progress: GenerationProgress) => void
}) {
  const { task, apiKey, signal, onProgress } = params
  pixAiBaseUrl(task.baseUrl)
  const deadline = Date.now() + 600000
  let backoff = 2000
  while (Date.now() < deadline) {
    signal?.throwIfAborted()
    let data
    try {
      data = await request(task.baseUrl, `/v1/task/${encodeURIComponent(task.taskId)}`, apiKey, task.useProxy, { signal })
      backoff = 2000
    } catch (error) {
      signal?.throwIfAborted()
      if (error instanceof PixAiHttpError && error.status !== 429 && error.status < 500 && !(error.status === 404 && Date.now() - task.submittedAt < 60000)) throw error
      onProgress?.({ stage: 'queue', message: 'PixAI status check interrupted, backing off and retrying; the task record is kept' })
      await delay(Math.min(Math.max(backoff, error instanceof PixAiHttpError ? error.retryAfter : 0), Math.max(0, deadline - Date.now())), signal)
      backoff = Math.min(backoff * 2, 30000)
      continue
    }
    if (data.status === 'failed' || data.status === 'cancelled') throw new PixAiTerminalError(`[PixAI] Task ${task.taskId} ${data.status}: ${JSON.stringify(data.error || data.outputs || {}).slice(0, 1000)}`)
    if (data.status === 'completed') {
      onProgress?.({ stage: 'download', message: 'PixAI generation finished, downloading and saving the image…' })
      let url = data.outputs?.mediaUrls?.[0]
      if (!url && data.outputs?.mediaIds?.[0]) {
        const media = await request(task.baseUrl, `/v1/media/${encodeURIComponent(data.outputs.mediaIds[0])}`, apiKey, task.useProxy, { signal })
        url = media.urls?.find((entry: { variant: string }) => entry.variant === 'PUBLIC')?.url
      }
      if (typeof url !== 'string' || new URL(url).protocol !== 'https:') throw new Error(`[PixAI] Task ${task.taskId} finished but has no valid image: ${JSON.stringify(data.outputs).slice(0, 1000)}`)
      // Never send the API key to a media CDN. Download errors retain the task.
      let response: Response
      try {
        response = await fetch(url, { signal: AbortSignal.any([...(signal ? [signal] : []), AbortSignal.timeout(60000)]) })
      } catch {
        signal?.throwIfAborted()
        throw new Error(`[PixAI] Result download interrupted; task ${task.taskId} is kept and can be resumed`)
      }
      if (!response.ok) throw new Error(`[PixAI] Image download failed with HTTP ${response.status}; task ${task.taskId} can be resumed`)
      const blob = await response.blob()
      if (!blob.type.startsWith('image/') || !blob.size) throw new Error('[PixAI] The downloaded result is not a valid image; resume the task to retry')
      const imageUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(String(reader.result))
        reader.onerror = () => reject(new Error('[PixAI] Failed to save the image; resume the task to retry'))
        reader.readAsDataURL(blob)
      })
      return { imageUrl, modelUsed: task.model, providerUsed: 'pixai' as const }
    }
    if (data.status !== 'waiting' && data.status !== 'running') throw new Error(`[PixAI] Unknown task status ${String(data.status)}; task ${task.taskId} is kept`)
    onProgress?.({ stage: data.status === 'waiting' ? 'queue' : 'running', message: data.status === 'waiting' ? 'PixAI queued…' : 'PixAI generating…' })
    await delay(2000, signal)
  }
  throw new Error(`[PixAI] Status check timed out; task ${task.taskId} is kept and can be resumed later`)
}

export async function generateWithPixAi(params: {
  recipe: RecipeState; prompt: string; config: ApiConfig; signal?: AbortSignal
  onProgress?: (progress: GenerationProgress) => void
  onSubmitting?: (prepared: PreparedPixAiGeneration) => Promise<void>
  onSubmitted?: (task: PixAiTaskHandle) => Promise<void>
}) {
  const { config, signal, onProgress } = params
  const baseUrl = pixAiBaseUrl(config.providers.pixai.baseUrl)
  const sources = pixAiSources(params.recipe)
  // Validate parameters before spending upload calls.
  pixAiPayload(params.prompt, config.pixaiParams, ['check', 'check', 'check'], config.providers.pixai.model)
  const mediaIds: string[] = []
  for (const [index, source] of sources.entries()) {
    const label = ['portrait', 'costume', 'pose'][index]
    onProgress?.({ stage: 'upload', message: `Uploading image ${index + 1}/3: ${label}…` })
    const blob = await preparePixAiImage(source, label, signal)
    const media = await request(baseUrl, '/v1/media/upload', config.providers.pixai.apiKey, config.useProxy, {
      method: 'POST', headers: { 'Content-Type': blob.type }, body: blob, signal,
    })
    if (typeof media.id !== 'string' || !media.id) throw new Error(`[PixAI] The ${label} upload did not return a media ID`)
    mediaIds.push(media.id)
  }
  const payload = pixAiPayload(params.prompt, config.pixaiParams, mediaIds, config.providers.pixai.model)
  await params.onSubmitting?.({ provider: 'pixai', baseUrl, payload })
  signal?.throwIfAborted()
  onProgress?.({ stage: 'queue', message: 'Submitting the PixAI task…' })
  const submittedAt = Date.now()
  let data
  try {
    // Creating a task is not idempotent: never retry this request.
    data = await request(baseUrl, '/v2/image/create', config.providers.pixai.apiKey, config.useProxy, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal,
    })
  } catch (error) {
    if (error instanceof PixAiHttpError && [400, 401, 403, 404, 413, 422, 429].includes(error.status)) throw new PixAiRejectedError(error.message)
    throw new PixAiUnknownError()
  }
  if (typeof data.id !== 'string' || !data.id) throw new PixAiUnknownError()
  const task: PixAiTaskHandle = { provider: 'pixai', taskId: data.id, baseUrl, model: payload.modelVersionId, submittedAt, useProxy: config.useProxy }
  try { await params.onSubmitted?.(task) } catch {
    throw new Error(`[PixAI] The task was created but saving its record failed. Task ID: ${task.taskId}. Keep the ID and resume the task; do not resubmit.`)
  }
  await delay(2000, signal)
  return resumePixAiTask({ task, apiKey: config.providers.pixai.apiKey, signal, onProgress })
}
