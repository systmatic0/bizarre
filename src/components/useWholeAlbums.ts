import { useEffect, useState } from 'react'
import { requestLastfm, toList } from './useLastfm'

// Fewer different songs than this usually means a playlist or a single, not the album.
const MIN_SONGS = 5
const DAYS = 30
const PAGE_SIZE = 200
const MAX_PAGES = 15

type Play = {
  name: string
  artist: { '#text': string }
  album: { '#text': string }
  image: { size: string; '#text': string }[]
  date?: { uts: string }
}

type Page = { recenttracks: { track?: Play | Play[]; '@attr': { totalPages: string } } }

type Album = { name: string; artist: string; image?: string; plays: number }

/** Every song played in the period. Last.fm's own top albums don't say how many songs the plays came from. */
async function getPlays(signal: AbortSignal) {
  const from = String(Math.floor(Date.now() / 1000) - DAYS * 24 * 60 * 60)
  const getPage = (page: number) =>
    requestLastfm({ method: 'user.getrecenttracks', from, limit: String(PAGE_SIZE), page: String(page) }, signal) as Promise<Page>

  const first = await getPage(1)
  const pageCount = Math.min(Number(first.recenttracks['@attr'].totalPages), MAX_PAGES)
  const rest = await Promise.all(Array.from({ length: Math.max(pageCount - 1, 0) }, (_, index) => getPage(index + 2)))

  // The song playing right now has no date and comes on every page.
  return [first, ...rest].flatMap((page) => toList(page.recenttracks.track)).filter((play) => play.date)
}

function getWholeAlbums(plays: Play[]): Album[] {
  const albums = new Map<string, Album & { songs: Set<string>; artists: Map<string, number> }>()

  for (const play of plays) {
    const name = play.album['#text']
    if (!name) continue

    // Songs with guests have another artist, so the cover tells which album it is.
    const image = play.image.find(({ size }) => size === 'extralarge')?.['#text'] || undefined
    const key = `${name}|${image ?? play.artist['#text']}`
    const album = albums.get(key) ?? { name, artist: '', image, plays: 0, songs: new Set(), artists: new Map() }
    const artist = play.artist['#text']

    album.plays += 1
    album.songs.add(play.name.toLowerCase())
    album.artists.set(artist, (album.artists.get(artist) ?? 0) + 1)
    albums.set(key, album)
  }

  return [...albums.values()]
    .filter(({ songs }) => songs.size >= MIN_SONGS)
    .sort((a, b) => b.plays - a.plays)
    .map(({ name, image, plays, artists }) => ({
      name,
      image,
      plays,
      artist: [...artists].sort((a, b) => b[1] - a[1])[0][0],
    }))
}

/** The most played albums that were listened to as albums. */
export function useWholeAlbums(count: number) {
  const [data, setData] = useState<Album[] | null>(null)
  const [hasFailed, setHasFailed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    getPlays(controller.signal)
      .then((plays) => setData(getWholeAlbums(plays).slice(0, count)))
      .catch(() => {
        if (!controller.signal.aborted) setHasFailed(true)
      })

    return () => controller.abort()
  }, [count])

  return { data, hasFailed }
}
