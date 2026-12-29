import { useEffect, useState } from 'react'

const API_KEY = import.meta.env.VITE_LASTFM_API_KEY as string | undefined
const POLL_INTERVAL_MS = 90_000

export const LASTFM_USERNAME = import.meta.env.VITE_LASTFM_USERNAME as string | undefined

export async function requestLastfm(params: Record<string, string>, signal: AbortSignal): Promise<unknown> {
  if (!API_KEY || !LASTFM_USERNAME) throw new Error('Last.fm is not set up')

  const query = new URLSearchParams({ ...params, user: LASTFM_USERNAME, api_key: API_KEY, format: 'json' })
  const response = await fetch(`https://ws.audioscrobbler.com/2.0/?${query}`, { signal })
  if (!response.ok) throw new Error(`Last.fm answered ${response.status}`)
  return response.json()
}

type Options<Result> = {
  method: string
  params?: Record<string, string>
  isPolling?: boolean
  /** Picks what the component needs. Define it outside the component, so it stays the same. */
  select: (response: unknown) => Result
}

/** `data` is null until the first answer. `hasFailed` is only true when there is nothing to show. */
export function useLastfm<Result>({ method, params, isPolling = false, select }: Options<Result>) {
  const [data, setData] = useState<Result | null>(null)
  const [hasFailed, setHasFailed] = useState(!API_KEY || !LASTFM_USERNAME)
  const query = new URLSearchParams({ ...params, method }).toString()

  useEffect(() => {
    if (!API_KEY || !LASTFM_USERNAME) return

    const controller = new AbortController()

    const load = async () => {
      try {
        setData(select(await requestLastfm(Object.fromEntries(new URLSearchParams(query)), controller.signal)))
        setHasFailed(false)
      } catch {
        if (!controller.signal.aborted) setHasFailed(true)
      }
    }

    const poll = () => {
      if (document.visibilityState === 'visible') load()
    }

    load()
    if (!isPolling) return () => controller.abort()

    const interval = window.setInterval(poll, POLL_INTERVAL_MS)
    document.addEventListener('visibilitychange', poll)

    return () => {
      controller.abort()
      window.clearInterval(interval)
      document.removeEventListener('visibilitychange', poll)
    }
  }, [query, isPolling, select])

  return { data, hasFailed: hasFailed && data === null }
}

/** Last.fm sends a single item without the array around it. */
export function toList<Item>(items: Item | Item[] | undefined): Item[] {
  if (!items) return []
  return Array.isArray(items) ? items : [items]
}
