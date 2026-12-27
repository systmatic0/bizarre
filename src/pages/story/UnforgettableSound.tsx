import Figure from '../../components/Figure'
import ProjectPage from '../../components/ProjectPage'
import { elsewhere, unforgettableSound } from './projects'

const meta = [
  { label: 'Role', value: 'Design Engineer' },
  { label: 'Year', value: '2026' },
  { label: 'Built with', value: 'Swift, SwiftUI, WebGL, Last.fm API, Claude Code' },
]

function UnforgettableSound() {
  return (
    <ProjectPage project={unforgettableSound} meta={meta} next={elsewhere}>
      <section>
        <p>My own music files and Spotify in one Mac app.</p>
        <p>
          It's connected to the <span>Last.fm API</span>: the app sends every song I finish there, and shows my top artists and songs from it.
        </p>
        <p>
          There's also an iPhone app. It syncs albums from the Mac over the cable, plays them on its own, and works as a remote for the Mac on the same Wi-Fi.
        </p>
        <p>
          Designed and built with <span>Claude Code</span>: native Swift, a web UI, and a WebGL visualizer that headbangs to the beat.
        </p>
        <p>
          It's all on <a href='https://github.com/systmatic0/the-unforgettable-sound' target='_blank' rel='noopener noreferrer'>GitHub</a>. Have a look, fork it, make it yours.
        </p>
      </section>

      <Figure images={unforgettableSound.screens ?? []} />
    </ProjectPage>
  )
}

export default UnforgettableSound
