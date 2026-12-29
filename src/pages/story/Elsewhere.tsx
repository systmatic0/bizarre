import ProjectPage from '../../components/ProjectPage'
import { elsewhere } from './projects'

const meta = [
  { label: 'Available in', value: 'Connect IQ Store', href: 'https://apps.garmin.com/en-US/apps/5878be49-c7c0-4e87-9803-a8bc9e9d113e' },
  { label: 'Year', value: '2026' },
  { label: 'Built with', value: 'Monkey C, Garmin Connect IQ, Python, Claude Code' },
]

function Elsewhere() {
  return (
    <ProjectPage project={elsewhere} meta={meta}>
      <section>
        <p>
          Elsewhere is a watch face for my Garmin Instinct 2X, with small pixel places to choose from. So far there are two: an Estonian bog with a hammock, and a snowy forest with a bonfire. It also runs on the Instinct 2, Instinct 3 Solar, Instinct E 45 mm and Descent G1, which share the same screen.
        </p>
        <p>
          The sun and moon follow the real sky. Day and night change when they do outside, and after sunset the moon comes out in its actual phase.
        </p>
        <p>
          The screen is 176 × 176 pixels, each either black or white, so all the light and mist is dithering. When I raise my wrist, the snow falls, the fire burns and the hammock swings for about ten seconds, then everything holds still to save the battery.
        </p>
        <p>
          The round window holds steps, body battery and the week's intensity minutes, and rearranges itself as the numbers grow. Every number except the time can be swapped for another Garmin metric, like heart rate, distance or altitude.
        </p>
        <p>The artwork is written in Python: a script draws every pixel, from the pine trees to the digits.</p>
        <p>
          Designed and built with <span>Claude Code</span>, with Monkey C on the watch. It's all on <a href='https://github.com/systmatic0/garmin-watch-faces' target='_blank' rel='noopener noreferrer'>GitHub</a>.
        </p>
      </section>
    </ProjectPage>
  )
}

export default Elsewhere
