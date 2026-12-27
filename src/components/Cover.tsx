import { useEffect, useRef, useState, type CSSProperties } from 'react'
import AlienVisualizer from './AlienVisualizer'
import Picture, { type PictureImage } from './Picture'
import '../styles/CaseStudy.css'

export type CoverImage = PictureImage & {
  isVisualizer?: boolean
}

type CoverProps = {
  /** Each slide holds one or more images side by side. */
  slides: CoverImage[][]
  loading?: 'lazy'
  transitionName?: string
  /** Names the carousel and lets it be focused. Leave out where a link covers it. */
  label?: string
  onClick?: () => void
}

/** How long the mouse has to rest in another image's zone before it switches. */
const SWITCH_DELAY_MS = 90
/** How far into the next zone the mouse has to go, as a share of a zone, so its edge doesn't flicker. */
const ZONE_MARGIN = 0.12
const RETURN_DELAY_MS = 350
/** Share of the remaining distance covered every 16 ms. */
const EASE = 0.16
/** The points show while they are at least this far from the top and bottom of the screen. */
const NEAR_MARGIN = '-200px 0px'

function Cover({ slides, loading, transitionName, label, onClick }: CoverProps) {
  const coverRef = useRef<HTMLDivElement | null>(null)
  const pointsRef = useRef<HTMLDivElement | null>(null)
  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const [current, setCurrent] = useState(0)
  const [isNear, setIsNear] = useState(false)
  const count = slides.length

  useEffect(() => {
    const scroller = scrollerRef.current
    // A tile's link lies over its cover, so the mouse is followed on their shared parent.
    const area = coverRef.current?.parentElement
    if (!scroller || !area || count < 2) return

    const isInstant = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let timer = 0
    let target = 0
    let chosen = 0
    let pending = 0

    const getStride = () => {
      const [first, second] = scroller.children as unknown as HTMLElement[]
      return second.offsetLeft - first.offsetLeft
    }

    const show = (index: number) => {
      chosen = index
      pending = index
      target = Math.min(index * getStride(), scroller.scrollWidth - scroller.clientWidth)
      if (frame) return
      let left = scroller.scrollLeft
      let last = performance.now()
      const step = (now: number) => {
        const elapsed = Math.max(0, now - last)
        last = now
        left += (target - left) * (isInstant ? 1 : 1 - (1 - EASE) ** (elapsed / 16))
        const isDone = Math.abs(target - left) < 0.5
        scroller.scrollLeft = isDone ? target : left
        frame = isDone ? 0 : requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }

    const schedule = (index: number, delay: number) => {
      if (index === pending) return
      window.clearTimeout(timer)
      pending = index
      if (index !== chosen) timer = window.setTimeout(() => show(index), delay)
    }

    const leave = () => schedule(0, RETURN_DELAY_MS)

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const rect = scroller.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      if (x < 0 || x > 1 || event.clientY < rect.top || event.clientY > rect.bottom) {
        leave()
        return
      }
      const position = x * count
      const isInChosenZone = position > chosen - ZONE_MARGIN && position < chosen + 1 + ZONE_MARGIN
      schedule(isInChosenZone ? chosen : Math.min(count - 1, Math.floor(position)), SWITCH_DELAY_MS)
    }

    const handleLeave = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') leave()
    }

    const handleKey = (event: KeyboardEvent) => {
      const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
      if (!direction) return
      event.preventDefault()
      window.clearTimeout(timer)
      show(Math.min(count - 1, Math.max(0, chosen + direction)))
    }

    const handleScroll = () => setCurrent(Math.round(scroller.scrollLeft / getStride()))

    area.addEventListener('pointermove', handleMove)
    area.addEventListener('pointerleave', handleLeave)
    scroller.addEventListener('keydown', handleKey)
    scroller.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
      area.removeEventListener('pointermove', handleMove)
      area.removeEventListener('pointerleave', handleLeave)
      scroller.removeEventListener('keydown', handleKey)
      scroller.removeEventListener('scroll', handleScroll)
    }
  }, [count])

  useEffect(() => {
    const points = pointsRef.current
    if (!points) return

    const observer = new IntersectionObserver((entries) => setIsNear(entries[entries.length - 1].isIntersecting), {
      root: points.closest('.app-scroll'),
      rootMargin: NEAR_MARGIN,
    })
    observer.observe(points)
    return () => observer.disconnect()
  }, [count])

  const style: CSSProperties = { viewTransitionName: transitionName }
  const carouselProps = count > 1 && label ? { role: 'group', 'aria-label': label, tabIndex: 0 } : undefined

  return (
    <div className={`case-study__cover${count > 1 ? ' case-study__cover--swipe' : ''}`} style={style} ref={coverRef}>
      <div className='case-study__cover-scroller' ref={scrollerRef} onClick={onClick} {...carouselProps}>
        {slides.map((slide) => (
          <div key={slide[0].src} className='case-study__cover-slide'>
            {slide.map((image) => (
              <div key={image.src} className='case-study__cover-cell'>
                {image.isVisualizer ? (
                  <AlienVisualizer poster={image.src} alt={image.alt} onDesktop />
                ) : (
                  <Picture image={image} loading={loading} />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
      {count > 1 && (
        <div className={`case-study__cover-points${isNear ? ' is-near' : ''}`} ref={pointsRef} aria-hidden='true'>
          {slides.map((slide, index) => (
            <i key={slide[0].src} className={index === current ? 'is-current' : undefined} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Cover
