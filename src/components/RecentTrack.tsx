import { Link } from 'react-router-dom'
import { toList, useLastfm } from './useLastfm'

type Track = {
  name: string
  artist: { '#text': string }
}

const params = { limit: '1' }

const getLabel = (response: unknown) => {
  const [track] = toList((response as { recenttracks?: { track?: Track | Track[] } }).recenttracks?.track)
  return track ? `${track.name} - ${track.artist['#text']}` : null
}

function RecentTrack() {
  const { data: label } = useLastfm({ method: 'user.getrecenttracks', params, isPolling: true, select: getLabel })

  if (!label) return null

  return (
    <Link className='recent-track' to='/music' aria-label={`Recent track: ${label}. See what I listen to`}>
      <i className='recent-track__bars' aria-hidden='true' />
      <p>{label}</p>
    </Link>
  )
}

export default RecentTrack
