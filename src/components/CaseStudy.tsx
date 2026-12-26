import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import AlienVisualizer from './AlienVisualizer'
import CaseStudyMeta, { type CaseStudyMetaItem } from './CaseStudyMeta'
import '../styles/CaseStudy.css'
import '../styles/Figure.css'

type CaseStudyImage = {
  src: string
  alt: string
  isVisualizer?: boolean
  onDesktop?: boolean
  srcSet?: string
  still?: string
  position?: string
  video?: { src: string; type: string; media?: string }[]
}

type CaseStudyMediaBlock = {
  layout?: 'stack' | 'grid-2' | 'grid-3'
  images: CaseStudyImage[]
}

type CaseStudyProps = {
  title: string
  tag: string
  description: ReactNode[]
  meta: CaseStudyMetaItem[]
  media: CaseStudyMediaBlock[]
  isOpen: boolean
  onToggle: () => void
  cover?: string
  coverRow?: string[]
  coverAspect?: string
}

const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const SCROLL_MS = 260

const SCROLL_GAP = 24

let stopScroll: (() => void) | null = null

function scrollToCard(card: HTMLElement) {
  const scroller = card.closest<HTMLElement>('.app-scroll')
  if (!scroller) return

  const getTop = () => {
    let top = 0
    let element: HTMLElement | null = card
    while (element && element !== scroller) {
      top += element.offsetTop
      element = element.offsetParent as HTMLElement | null
    }
    return top
  }

  stopScroll?.()
  scroller.style.overflowAnchor = 'none'
  const startGap = getTop() - scroller.scrollTop
  const startTime = performance.now()
  let frame = 0

  const stop = () => {
    window.cancelAnimationFrame(frame)
    scroller.style.overflowAnchor = ''
    scroller.removeEventListener('wheel', stop)
    scroller.removeEventListener('touchmove', stop)
    stopScroll = null
  }

  const step = () => {
    const progress = Math.min(1, (performance.now() - startTime) / SCROLL_MS)
    const eased = prefersReducedMotion ? 1 : 1 - (1 - progress) ** 4
    scroller.scrollTop = getTop() - (startGap + (SCROLL_GAP - startGap) * eased)

    if (progress < 1) frame = window.requestAnimationFrame(step)
    else stop()
  }

  scroller.addEventListener('wheel', stop, { passive: true })
  scroller.addEventListener('touchmove', stop, { passive: true })
  stopScroll = stop
  frame = window.requestAnimationFrame(step)
}

const IMAGE_SIZES = '(max-width: 640px) calc(100vw - 50px), 782px'

function CaseStudyPicture({ image, className, loading }: { image: CaseStudyImage; className?: string; loading?: 'lazy' }) {
  const style = image.position ? { objectPosition: image.position } : undefined
  if (image.video && !prefersReducedMotion) {
    return (
      <video className={className} poster={image.src} aria-label={image.alt} style={style} autoPlay muted loop playsInline preload='auto'>
        {image.video.map((source) => (
          <source key={source.src} src={source.src} type={source.type} media={source.media} />
        ))}
      </video>
    )
  }

  const img = (
    <img className={className} src={image.src} srcSet={image.srcSet} sizes={image.srcSet ? IMAGE_SIZES : undefined} alt={image.alt} loading={loading} style={style} />
  )
  if (!image.still) return img
  return (
    <picture>
      <source media='(prefers-reduced-motion: reduce)' srcSet={image.still} />
      {img}
    </picture>
  )
}

function CaseStudy({ title, tag, description, meta, media, isOpen, onToggle, cover, coverRow, coverAspect }: CaseStudyProps) {
  const [hasLoadedAll, setHasLoadedAll] = useState(isOpen)
  const panelId = useId()
  const cardRef = useRef<HTMLElement | null>(null)

  useEffect(() => () => stopScroll?.(), [])

  const close = useCallback(() => {
    const card = cardRef.current
    const frame = card?.closest('.app-scroll')
    if (card && frame && card.getBoundingClientRect().top < frame.getBoundingClientRect().top) scrollToCard(card)
    onToggle()
  }, [onToggle])

  useEffect(() => {
    if (!isOpen) return

    const handleClick = (event: MouseEvent) => {
      if ((event.target as Element).closest('.case-study, a, button, nav')) return
      if (window.getSelection()?.isCollapsed === false) return

      close()
    }

    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [isOpen, close])

  const allImages = media.flatMap((block) => block.images)
  const coverImages = coverRow
    ? allImages.filter((image) => coverRow.includes(image.src))
    : [allImages.find((image) => image.src === cover) ?? allImages[0]]
  const otherBlocks = media
    .map((block) => ({ ...block, images: block.images.filter((image) => !coverImages.includes(image)) }))
    .filter((block) => block.images.length > 0)

  return (
    <article className={`case-study${isOpen ? ' is-open' : ''}`} ref={cardRef}>
      <div className='case-study__head'>
        <h3 className='case-study__heading'>
          <button
            type='button'
            className='case-study__toggle'
            aria-expanded={isOpen}
            aria-controls={panelId}
            onPointerEnter={() => setHasLoadedAll(true)}
            onClick={() => {
              setHasLoadedAll(true)
              if (!isOpen && cardRef.current) scrollToCard(cardRef.current)
              onToggle()
            }}
          >
            <span className='case-study__title'>{title}</span>
            <span className='case-study__tag'>{tag}</span>
          </button>
        </h3>
        {coverImages.length > 1 ? (
          <div className='case-study__cover case-study__cover--row' style={coverAspect ? { aspectRatio: coverAspect } : undefined}>
            {coverImages.map((image) =>
              image.isVisualizer ? (
                <div key={image.src} className='case-study__cover-cell'>
                  <AlienVisualizer poster={image.src} alt={image.alt} onDesktop={image.onDesktop} />
                </div>
              ) : (
                <CaseStudyPicture key={image.src} image={image} loading={isOpen ? undefined : 'lazy'} />
              ),
            )}
          </div>
        ) : (
          <CaseStudyPicture image={coverImages[0]} className='case-study__cover' loading={isOpen ? undefined : 'lazy'} />
        )}
      </div>

      <div className='case-study__panel' id={panelId}>
        <div className='case-study__clip'>
          <div className='case-study__body'>
            <div className='case-study__text'>
              <CaseStudyMeta items={meta} />
              <div className='case-study__description'>
                {description.map((paragraph, index) => (
                  <div key={index}>{paragraph}</div>
                ))}
              </div>
            </div>

            {hasLoadedAll &&
              otherBlocks.map((block) => (
                <div key={block.images[0].src} className={`figure__images figure__images--${block.layout ?? 'stack'}`}>
                  {block.images.map((image) => (
                    <div key={image.src} className='figure__image' onClick={close}>
                      {image.isVisualizer && isOpen ? <AlienVisualizer poster={image.src} alt={image.alt} onDesktop={image.onDesktop} /> : <CaseStudyPicture image={image} />}
                    </div>
                  ))}
                </div>
              ))}
          </div>
        </div>
      </div>
    </article>
  )
}

export default CaseStudy
