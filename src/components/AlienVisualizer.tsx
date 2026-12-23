import { useEffect, useRef } from 'react'
import { startAlienVisualizer } from './alienScene'
import '../styles/AlienVisualizer.css'

// The Unforgettable Sound's visualizer, live. The still stays underneath: it
// shows until the first frame, and instead of it where WebGL 2 isn't there.
//
// With `onDesktop`, the still is a screenshot of the app's visualizer window on
// the Mac desktop, and the live one is drawn into that window, in its place.
function AlienVisualizer({ poster, alt, onDesktop }: { poster: string; alt: string; onDesktop?: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    return startAlienVisualizer(root, '/unforgettable-sound/alien.svg') ?? undefined
  }, [])

  if (onDesktop) {
    return (
      <div className='alien-visualizer alien-visualizer--desktop' role='img' aria-label={alt}>
        <img src={poster} alt='' />
        <div ref={ref} className='alien-visualizer__window' />
        {/* Over the drawing, as the window's own buttons are. */}
        <div className='alien-visualizer__lights' aria-hidden='true'>
          <i />
          <i />
          <i />
        </div>
      </div>
    )
  }

  return (
    <div ref={ref} className='alien-visualizer' role='img' aria-label={alt}>
      <img src={poster} alt='' />
    </div>
  )
}

export default AlienVisualizer
