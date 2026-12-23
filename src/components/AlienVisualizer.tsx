import { useEffect, useRef } from 'react'
import '../styles/AlienVisualizer.css'

function AlienVisualizer({ poster, alt, onDesktop }: { poster: string; alt: string; onDesktop?: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    let stop: (() => void) | null = null
    let isCancelled = false
    let idle = 0
    const start = () => {
      const run = () =>
        import('./alienScene').then(({ startAlienVisualizer }) => {
          if (!isCancelled) stop = startAlienVisualizer(root, '/unforgettable-sound/alien.svg')
        })
      idle = window.requestIdleCallback ? window.requestIdleCallback(run, { timeout: 2000 }) : window.setTimeout(run, 200)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      isCancelled = true
      window.removeEventListener('load', start)
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      else window.clearTimeout(idle)
      stop?.()
    }
  }, [])

  if (onDesktop) {
    return (
      <div className='alien-visualizer alien-visualizer--desktop' role='img' aria-label={alt}>
        <img src={poster} alt='' />
        <div ref={ref} className='alien-visualizer__window' />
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
