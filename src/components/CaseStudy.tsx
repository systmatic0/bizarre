import { useId, useState, type ReactNode } from 'react'
import { Plus } from 'lucide-react'
import '../styles/CaseStudy.css'

type CaseStudyMetaItem = {
  label: string
  value: string
  href?: string
}

type CaseStudyImage = {
  src: string
  alt: string
  // A looping, muted clip instead of a still: `src` is the poster frame.
  video?: string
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
  // `src` of the image to show on the closed card. Defaults to the first one.
  cover?: string
}

const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// One project: a card with a title, a tag and a cover, which opens in place to
// the full write-up and the rest of the images.
function CaseStudy({ title, tag, description, meta, media, cover }: CaseStudyProps) {
  const [isOpen, setIsOpen] = useState(false)
  // The extra images only start loading once someone asks for them.
  const [hasOpened, setHasOpened] = useState(false)
  const panelId = useId()

  const allImages = media.flatMap((block) => block.images)
  const coverImage = allImages.find((image) => image.src === cover) ?? allImages[0]
  const restBlocks = media
    .map((block) => ({ ...block, images: block.images.filter((image) => image !== coverImage) }))
    .filter((block) => block.images.length > 0)

  return (
    <article className={`case-study${isOpen ? ' is-open' : ''}`}>
      <h2 className='case-study__heading'>
        <button
          type='button'
          className='case-study__toggle'
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => {
            setHasOpened(true)
            setIsOpen((open) => !open)
          }}
        >
          <span className='case-study__bar'>
            <span className='case-study__title'>{title}</span>
            <span className='case-study__tag'>{tag}</span>
            <Plus className='case-study__icon' size={16} strokeWidth={1.75} aria-hidden='true' />
          </span>
          <img className='case-study__cover' src={coverImage.src} alt='' loading='lazy' />
        </button>
      </h2>

      <div className='case-study__panel' id={panelId}>
        <div className='case-study__clip'>
          <div className='case-study__body'>
            <div className='case-study__text'>
              <div className='case-study__description'>
                {description.map((paragraph, index) => (
                  // A div, since some entries are lists.
                  <div key={index}>{paragraph}</div>
                ))}
              </div>
              <dl className='case-study__meta'>
                {meta.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>
                      {item.href ? (
                        <a href={item.href} target='_blank' rel='noopener noreferrer'>
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {hasOpened &&
              restBlocks.map((block, index) => (
                <div key={index} className={`case-study__media case-study__media--${block.layout ?? 'stack'}`}>
                  {block.images.map((image) =>
                    image.video ? (
                      <video
                        key={image.src}
                        src={image.video}
                        poster={image.src}
                        aria-label={image.alt}
                        autoPlay={!prefersReducedMotion}
                        muted
                        loop
                        playsInline
                        preload='metadata'
                      />
                    ) : (
                      <img key={image.src} src={image.src} alt={image.alt} />
                    ),
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>
    </article>
  )
}

export default CaseStudy
