import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import Background from './Background'

type PageLayoutProps = {
  children: ReactNode
}

const GLOW_FALLOFF_PX = 640

const GLOW_MAX_ALPHA = 0.85
const GLOW_MIN_ALPHA = 0.12
const GLOW_CARD_SELECTOR = '.case-study, .case-study-page__card'

const SPOT_SELECTOR = '.shiny-edge'
const SPOT_FALLOFF_PX = 120
const SPOT_MAX_ALPHA = 0.5
const SPOT_MIN_ALPHA = 0

function PageLayout({ children }: PageLayoutProps) {
  const location = useLocation()
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, left: 0 })
  }, [location.pathname])

  useEffect(() => {
    // Same as in index.html.
    const homeTitle = 'Karl Simmer – Design Engineer'
    const contentElement = contentRef.current

    if (!contentElement) {
      document.title = homeTitle
      return
    }

    const updateTitle = () => {
      if (location.pathname === '/') {
        document.title = homeTitle
        return
      }

      const pageHeading = contentElement.querySelector('h1')
      const pageTitle = pageHeading?.dataset.title ?? pageHeading?.textContent?.trim()
      document.title = pageTitle ? `${pageTitle} – Karl Simmer` : homeTitle
    }

    const frame = window.requestAnimationFrame(updateTitle)
    const observer = new MutationObserver(updateTitle)

    observer.observe(contentElement, {
      childList: true,
      subtree: true,
      characterData: true,
    })

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [location.pathname])

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const groups = [
        { selector: GLOW_CARD_SELECTOR, falloff: GLOW_FALLOFF_PX, min: GLOW_MIN_ALPHA, max: GLOW_MAX_ALPHA },
        { selector: SPOT_SELECTOR, falloff: SPOT_FALLOFF_PX, min: SPOT_MIN_ALPHA, max: SPOT_MAX_ALPHA },
      ]

      for (const { selector, falloff, min, max } of groups) {
        for (const card of document.querySelectorAll<HTMLElement>(selector)) {
          card.classList.remove('container--gradient-resetting')

          const rect = card.getBoundingClientRect()
          const xPercent = ((event.clientX - rect.left) / rect.width) * 100
          const yPercent = ((event.clientY - rect.top) / rect.height) * 100

          const nearestX = Math.min(Math.max(event.clientX, rect.left), rect.right)
          const nearestY = Math.min(Math.max(event.clientY, rect.top), rect.bottom)
          const distance = Math.hypot(event.clientX - nearestX, event.clientY - nearestY)
          const proximity = Math.max(0, 1 - distance / falloff) ** 2
          const alpha = min + (max - min) * proximity

          card.style.setProperty('--glow-x', `${xPercent}%`)
          card.style.setProperty('--glow-y', `${yPercent}%`)
          card.style.setProperty('--glow-alpha', String(alpha))
        }
      }
    }

    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget !== null) return

      const cards = document.querySelectorAll<HTMLElement>(GLOW_CARD_SELECTOR)
      for (const card of cards) {
        card.classList.add('container--gradient-resetting')
        card.style.setProperty('--glow-alpha', String(GLOW_MIN_ALPHA))
      }
      for (const spot of document.querySelectorAll<HTMLElement>(SPOT_SELECTOR)) {
        spot.style.setProperty('--glow-alpha', String(SPOT_MIN_ALPHA))
      }
    }

    window.addEventListener('pointermove', handlePointerMove)
    document.addEventListener('pointerout', handlePointerOut)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerout', handlePointerOut)
    }
  }, [])

  return (
    <div>
      <div className='app-frame'>
        <Background />
        <div ref={scrollRef} className='app-scroll'>
          <div ref={contentRef} className='app-content'>
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PageLayout
