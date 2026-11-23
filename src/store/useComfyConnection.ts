import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'sonner'
import { comfyFetch, normalizeComfyBase } from '@/services/aiGenerator'

export type ComfyConnectionState = {
  status: 'notconfigured' | 'unchecked' | 'checking' | 'connected' | 'error' | 'offline'
  checkedAt?: number
  info?: string
  error?: string
}

export const COMFY_CONNECTION_LABELS: Record<ComfyConnectionState['status'], string> = {
  notconfigured: 'No address set', unchecked: 'Not checked yet', checking: 'Checking…', connected: 'HTTP reachable', error: 'Connection failed', offline: 'Browser offline',
}
const TOAST_ID = 'comfy-connection-test'
const isOffline = () => navigator.onLine === false

// The root Provider owns the single checker; pages only register whether they need checking, and the generation task's WebSocket is unaffected.
export function useComfyConnection(baseUrl: string, apiKey: string, enabled: boolean) {
  const scope = useMemo(() => Symbol(baseUrl ? apiKey ? 'authenticated-endpoint' : 'anonymous-endpoint' : 'unconfigured-endpoint'), [baseUrl, apiKey])
  const [saved, setSaved] = useState<{ scope: symbol; value: ComfyConnectionState }>()
  const request = useRef<{ controller: AbortController; epoch: number; manual: boolean } | null>(null)
  const epoch = useRef(0)
  const initialStatus = !baseUrl.trim() ? 'notconfigured' : isOffline() ? 'offline' : 'unchecked'
  const connection: ComfyConnectionState = saved?.scope === scope ? saved.value : { status: initialStatus }

  const abort = useCallback(() => {
    epoch.current += 1
    request.current?.controller.abort()
    if (request.current?.manual) toast.dismiss(TOAST_ID)
    request.current = null
    setSaved((previous) => previous?.value.status === 'checking' ? { ...previous, value: { ...previous.value, status: 'unchecked' } } : previous)
  }, [])

  const checkConnection = useCallback(async (manual = false) => {
    if (!enabled || document.visibilityState !== 'visible') return
    if (request.current && !manual) return
    abort()
    if (!baseUrl.trim() || isOffline()) {
      const value: ComfyConnectionState = { status: !baseUrl.trim() ? 'notconfigured' : 'offline' }
      setSaved({ scope, value })
      if (manual) toast.error(COMFY_CONNECTION_LABELS[value.status], { id: TOAST_ID })
      return
    }
    const controller = new AbortController()
    const startedEpoch = epoch.current
    request.current = { controller, epoch: startedEpoch, manual }
    setSaved((previous) => ({ scope, value: { ...(previous?.scope === scope ? previous.value : {}), status: 'checking', error: undefined } }))
    if (manual) toast.loading('Checking the ComfyUI HTTP connection…', { id: TOAST_ID })
    const timeout = setTimeout(() => controller.abort('timeout'), 8000)
    const publish = (value: ComfyConnectionState) => {
      if (epoch.current !== startedEpoch) return
      setSaved({ scope, value })
      if (manual) {
        if (value.status === 'connected') toast.success(`HTTP connection OK: ${value.info}`, { id: TOAST_ID })
        else toast.error(value.error || COMFY_CONNECTION_LABELS[value.status], { id: TOAST_ID, duration: 10000 })
      }
    }
    try {
      const response = await comfyFetch(normalizeComfyBase(baseUrl), '/system_stats', { signal: controller.signal }, apiKey, 8000)
      if (!response.ok) {
        publish({ status: 'error', checkedAt: Date.now(), error: response.status === 401 || response.status === 403 ? `Authentication failed (HTTP ${response.status}). Check your API key / auth settings` : `HTTP ${response.status}. Check the ComfyUI service and proxy` })
        return
      }
      const data = await response.json()
      controller.signal.throwIfAborted()
      if (!data?.system || typeof data.system !== 'object' || Array.isArray(data.system)) {
        publish({ status: 'error', checkedAt: Date.now(), error: 'The response is not in ComfyUI system_stats format. Check the address' })
        return
      }
      // Only show allowed version characters so the backend response or error text cannot leak credentials.
      const version = typeof data.system.comfyui_version === 'string' && /^[\d.a-zA-Z_-]{1,40}$/.test(data.system.comfyui_version) && (!apiKey.trim() || !data.system.comfyui_version.includes(apiKey.trim())) ? data.system.comfyui_version : 'unknown version'
      publish({ status: 'connected', checkedAt: Date.now(), info: `ComfyUI ${version}` })
    } catch {
      publish({ status: isOffline() ? 'offline' : 'error', checkedAt: Date.now(), error: controller.signal.reason === 'timeout' ? 'Connection check timed out (8 seconds). Check whether ComfyUI is busy or unresponsive' : 'Cannot read ComfyUI status. Check the service, address, CORS, and local network access permission' })
    } finally {
      clearTimeout(timeout)
      if (request.current?.epoch === startedEpoch) request.current = null
    }
  }, [enabled, baseUrl, apiKey, scope, abort])

  useEffect(() => {
    const activate = () => {
      if (document.visibilityState === 'visible') void checkConnection()
      else abort()
    }
    const offline = () => { abort(); setSaved({ scope, value: { status: baseUrl.trim() ? 'offline' : 'notconfigured' } }) }
    if (!enabled) return abort
    activate()
    const interval = setInterval(activate, 30_000)
    window.addEventListener('online', activate)
    window.addEventListener('offline', offline)
    document.addEventListener('visibilitychange', activate)
    return () => {
      abort()
      clearInterval(interval)
      window.removeEventListener('online', activate)
      window.removeEventListener('offline', offline)
      document.removeEventListener('visibilitychange', activate)
    }
  }, [enabled, baseUrl, scope, checkConnection, abort])

  return { comfyConnection: connection, checkComfyConnection: checkConnection }
}
