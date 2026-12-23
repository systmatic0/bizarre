import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import AlienVisualizer from './AlienVisualizer'
import CaseStudyMeta, { type CaseStudyMetaItem } from './CaseStudyMeta'
import '../styles/CaseStudy.css'
import '../styles/Figure.css'

type CaseStudyImage = {
  src: string
  alt: string
  // The visualizer, drawn live, instead of a still: `src` is shown until it starts.
  isVisualizer?: boolean
  // For the visualizer: `src` shows it in its window on the Mac desktop, and it's drawn there.
  onDesktop?: boolean
  // The same image in more widths, for sharper screens, as in an <img> srcset.
  srcSet?: string
  // For an animated `src`: a still shown instead to people who prefer less motion.
  still?: string
  // Which part stays in view where the image is cropped, as in CSS object-position.
  position?: string
  // A looping video in its place, in the order the browser should try them.
  // `src` is its poster, and all that people who prefer less motion see.
  video?: { src: string; type: string; media?: string }[]
}

type CaseStudyMediaBlock = {
  layout?: 'stack' | 'grid-2' | 'grid-3'
  images: CaseStudyImage[]
}

type CaseStudyProps = {
  title: string
  // What kind of thing it is, in a word or two.
  tag: string
  description: ReactNode[]
  meta: CaseStudyMetaItem[]
  media: CaseStudyMediaBlock[]
  isOpen: boolean
  onToggle: () => void
  // `src` of the image to show on the closed card. Defaults to the first one.
  cover?: string
  // Instead of `cover`: several images side by side as the cover, by `src`.
  coverRow?: string[]
}

const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// A little longer than the 0.22s open/close transitions.
const SCROLL_MS = 260
// Space left between the top of the frame and an opened card.
const SCROLL_GAP = 24

let stopScroll: (() => void) | null = null

// Brings a card that's opening up to the top. Not scrollIntoView: the card
// that was open may be closing further up, which moves the target meanwhile,
// so the position is worked out afresh on every frame.
function scrollToCard(card: HTMLElement) {
  const scroller = card.closest<HTMLElement>('.app-scroll')
  if (!scroller) return

  // offsetTop, as it ignores the rise-in animation's movement.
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
  // The browser's own scroll anchoring would correct for the same movement.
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

  // Scrolling by hand takes over.
  scroller.addEventListener('wheel', stop, { passive: true })
  scroller.addEventListener('touchmove', stop, { passive: true })
  stopScroll = stop
  frame = window.requestAnimationFrame(step)
}

// How wide card images are shown: the card's width less its padding.
const IMAGE_SIZES = '(max-width: 640px) calc(100vw - 50px), 782px'

// An image or a looping video, or for people who prefer less motion, a still.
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

// One project: a card with a title, a tag and a cover, which opens in place to
// the full write-up, followed by the rest of the images.
function CaseStudy({ title, tag, description, meta, media, isOpen, onToggle, cover, coverRow }: CaseStudyProps) {
  // The other images only start loading once the card is hovered or opened.
  const [hasLoadedAll, setHasLoadedAll] = useState(isOpen)
  const panelId = useId()
  const cardRef = useRef<HTMLElement | null>(null)

  useEffect(() => () => stopScroll?.(), [])

  const close = useCallback(() => {
    const card = cardRef.current
    const frame = card?.closest('.app-scroll')
    // Scrolled down past its top: go back up to it, or the page would jump.
    if (card && frame && card.getBoundingClientRect().top < frame.getBoundingClientRect().top) scrollToCard(card)
    onToggle()
  }, [onToggle])

  // Clicking the page around the cards closes the open one.
  useEffect(() => {
    if (!isOpen) return

    const handleClick = (event: MouseEvent) => {
      // Cards handle their own clicks, and links and the menu do their own thing.
      if ((event.target as Element).closest('.case-study, a, button, nav')) return
      // The end of a drag to select text also counts as a click.
      if (window.getSelection()?.isCollapsed === false) return

      close()
    }

    // Capture, to run before a click removes what it landed on.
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
        <h2 className='case-study__heading'>
          {/* Its click area is stretched over the cover below. */}
          <button
            type='button'
            className='case-study__toggle'
            aria-expanded={isOpen}
            aria-controls={panelId}
            // A head start on loading, so they're there when it opens.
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
        </h2>
        {coverImages.length > 1 ? (
          <div className='case-study__cover case-study__cover--row'>
            {coverImages.map((image) =>
              // The visualizer drawn live, open or closed (it rests while out of view).
              image.isVisualizer ? (
                <div key={image.src} className='case-study__cover-cell'>
                  <AlienVisualizer poster={image.src} alt={image.alt} onDesktop={image.onDesktop} />
                </div>
              ) : (
                <CaseStudyPicture key={image.src} image={image} loading='lazy' />
              ),
            )}
          </div>
        ) : (
          <CaseStudyPicture image={coverImages[0]} className='case-study__cover' loading='lazy' />
        )}
      </div>

      <div className='case-study__panel' id={panelId}>
        <div className='case-study__clip'>
          <div className='case-study__body'>
            <div className='case-study__text'>
              <CaseStudyMeta items={meta} />
              <div className='case-study__description'>
                {description.map((paragraph, index) => (
                  // A div, since some entries are lists.
                  <div key={index}>{paragraph}</div>
                ))}
              </div>
            </div>

            {hasLoadedAll &&
              otherBlocks.map((block) => (
                <div key={block.images[0].src} className={`figure__images figure__images--${block.layout ?? 'stack'}`}>
                  {block.images.map((image) => (
                    // Closes the card. Only a shortcut: the title does it too.
                    <div key={image.src} className='figure__image' onClick={close}>
                      {/* Only drawn while the card is open. */}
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
