import { ArrowUpRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { LASTFM_USERNAME, toList, useLastfm } from '../components/useLastfm'
import '../styles/Music.css'

type Image = { size: string; '#text': string }
type Item = { name: string; detail?: string; image?: string; note: string; isPlaying?: boolean }

type RecentTrack = {
  name: string
  artist: { '#text': string }
  image: Image[]
  date?: { uts: string }
  '@attr'?: { nowplaying?: string }
}

type TopItem = {
  name: string
  playcount: string
  artist?: { name: string }
  image: Image[]
}

const COUNT = 5
const recentParams = { limit: String(COUNT) }
const topParams = { limit: String(COUNT), period: '1month' }

const getImage = (images: Image[], size: string) => images.find((image) => image.size === size)?.['#text'] || undefined

const relativeTime = new Intl.RelativeTimeFormat('en', { style: 'narrow' })

function getTimeAgo(seconds: number) {
  const minutes = Math.round((Date.now() / 1000 - seconds) / 60)
  if (minutes < 1) return 'now'
  if (minutes < 60) return relativeTime.format(-minutes, 'minute')
  if (minutes < 24 * 60) return relativeTime.format(-Math.round(minutes / 60), 'hour')
  return relativeTime.format(-Math.round(minutes / (24 * 60)), 'day')
}

const getSince = (response: unknown) => {
  const { user } = response as { user: { registered: { unixtime: string } } }
  return new Date(Number(user.registered.unixtime) * 1000).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Tallinn',
  })
}

// A song that is playing comes on top of the limit, so there can be one too many.
const getRecent = (response: unknown): Item[] =>
  toList((response as { recenttracks: { track?: RecentTrack | RecentTrack[] } }).recenttracks.track)
    .slice(0, COUNT)
    .map((track) => {
      const isPlaying = track['@attr']?.nowplaying === 'true'
      return {
        name: track.name,
        detail: track.artist['#text'],
        image: getImage(track.image, 'large'),
        note: isPlaying || !track.date ? 'now' : getTimeAgo(Number(track.date.uts)),
        isPlaying,
      }
    })

const toItem = (item: TopItem): Item => ({
  name: item.name,
  detail: item.artist?.name,
  image: getImage(item.image, 'extralarge'),
  note: `${item.playcount} ${item.playcount === '1' ? 'play' : 'plays'}`,
})

const getAlbums = (response: unknown) =>
  toList((response as { topalbums: { album?: TopItem | TopItem[] } }).topalbums.album).map(toItem)

// Last.fm only has a placeholder star as the image of artists and top tracks.
const getArtists = (response: unknown) =>
  toList((response as { topartists: { artist?: TopItem | TopItem[] } }).topartists.artist)
    .map((artist) => ({ ...toItem(artist), image: undefined }))

const getTracks = (response: unknown) =>
  toList((response as { toptracks: { track?: TopItem | TopItem[] } }).toptracks.track)
    .map((track) => ({ ...toItem(track), image: undefined }))

type ListProps = {
  title: string
  period?: string
  layout: 'covers' | 'rows' | 'ranks'
  items: Item[] | null
  hasFailed: boolean
}

function MusicList({ title, period, layout, items, hasFailed }: ListProps) {
  return (
    <section className={`music-list music-list--${layout}`} aria-busy={!items && !hasFailed}>
      <h2>
        {title}
        {period && <small>{period}</small>}
      </h2>

      {hasFailed && <p>Last.fm isn't answering right now.</p>}
      {items?.length === 0 && <p>Nothing played yet.</p>}

      {!hasFailed && items?.length !== 0 && (
        <ol>
          {/* Empty items hold the space until the answer is here. */}
          {(items ?? Array.from({ length: COUNT }, () => null)).map((item, index) => (
            <li key={index}>
              {layout === 'ranks' ? (
                <i className='music-list__rank'>{index + 1}</i>
              ) : (
                <div className='music-list__cover'>
                  {item?.image && <img src={item.image} alt='' width={300} height={300} />}
                </div>
              )}
              <div className='music-list__text'>
                <p>{item?.name ?? '\u00a0'}</p>
                {item?.detail && <p>{item.detail}</p>}
              </div>
              <p className='music-list__note'>
                {item?.isPlaying && <i className='recent-track__bars' aria-hidden='true' />}
                {item?.note ?? '\u00a0'}
              </p>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

function Music() {
  const { data: since } = useLastfm({ method: 'user.getinfo', select: getSince })
  const recent = useLastfm({ method: 'user.getrecenttracks', params: recentParams, isPolling: true, select: getRecent })
  const albums = useLastfm({ method: 'user.gettopalbums', params: topParams, select: getAlbums })
  const artists = useLastfm({ method: 'user.gettopartists', params: topParams, select: getArtists })
  const tracks = useLastfm({ method: 'user.gettoptracks', params: topParams, select: getTracks })

  return (
    <div className='home-page music-page'>
      <PageHeader />

      <div className='music-intro'>
        <div>
          <h1>{LASTFM_USERNAME ?? 'Music'}</h1>
          <p>{since ? `Scrobbling since ${since}` : '\u00a0'}</p>
        </div>
        {LASTFM_USERNAME && (
          <a className='home-links__pill music-intro__link' href={`https://www.last.fm/user/${LASTFM_USERNAME}`} target='_blank' rel='noopener noreferrer'>
            Last.fm
            <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden='true' />
          </a>
        )}
      </div>

      <div className='music-page__card'>
        <MusicList title='Recent tracks' layout='rows' items={recent.data} hasFailed={recent.hasFailed} />
        <MusicList title='Top albums' period='30 days' layout='covers' items={albums.data} hasFailed={albums.hasFailed} />
        <div className='music-page__columns'>
          <MusicList title='Top artists' period='30 days' layout='ranks' items={artists.data} hasFailed={artists.hasFailed} />
          <MusicList title='Top tracks' period='30 days' layout='ranks' items={tracks.data} hasFailed={tracks.hasFailed} />
        </div>
      </div>
    </div>
  )
}

export default Music
