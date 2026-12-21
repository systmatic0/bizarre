import { useEffect, useState } from 'react'
import { Music } from 'lucide-react'

type Track = {
  name: string
  artist: { '#text': string }
}

type RecentTracksResponse = {
  recenttracks?: {
    track?: Track | Track[]
  }
}

const API_KEY = import.meta.env.VITE_LASTFM_API_KEY as string | undefined
const USERNAME = import.meta.env.VITE_LASTFM_USERNAME as string | undefined
const POLL_INTERVAL_MS = 90_000

// The last track scrobbled to Last.fm, as one line linking to the profile.
// Renders nothing until there's a track, or if Last.fm can't be reached.
function RecentTrack() {
  const [label, setLabel] = useState<string | null>(null)

  useEffect(() => {
    if (!API_KEY || !USERNAME) return

    const controller = new AbortController()

    const load = async () => {
      if (document.visibilityState !== 'visible') return

      const url = new URL('https://ws.audioscrobbler.com/2.0/')
      url.search = new URLSearchParams({
        method: 'user.getrecenttracks',
        user: USERNAME,
        api_key: API_KEY,
        limit: '1',
        format: 'json',
      }).toString()

      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) return

        const tracks = ((await response.json()) as RecentTracksResponse).recenttracks?.track
        const track = Array.isArray(tracks) ? tracks[0] : tracks
        if (track) setLabel(`${track.name} - ${track.artist['#text']}`)
      } catch {
        // Offline or aborted: keep whatever was showing.
      }
    }

    load()
    const interval = window.setInterval(load, POLL_INTERVAL_MS)
    document.addEventListener('visibilitychange', load)

    return () => {
      controller.abort()
      window.clearInterval(interval)
      document.removeEventListener('visibilitychange', load)
    }
  }, [])

  if (!label) return null

  return (
    <a
      className='recent-track'
      href={`https://www.last.fm/user/${USERNAME}`}
      target='_blank'
      rel='noopener noreferrer'
      aria-label={`Recent track on Last.fm: ${label}`}
    >
      <Music size={14} strokeWidth={1.75} aria-hidden='true' />
      <p>{label}</p>
    </a>
  )
}

export default RecentTrack
