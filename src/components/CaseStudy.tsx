import type { ReactNode } from 'react'
import CaseStudyMeta, { type CaseStudyMetaItem } from './CaseStudyMeta'
import Cover from './Cover'
import type { PictureImage } from './Picture'
import '../styles/CaseStudy.css'

const PER_SLIDE = { stack: 1, 'grid-3': 3, 'grid-3x2': 6 }

type CaseStudyMediaBlock = {
  layout?: keyof typeof PER_SLIDE
  images: PictureImage[]
}

type CaseStudyProps = {
  title: string
  tag: string
  description: ReactNode[]
  meta: CaseStudyMetaItem[]
  media: CaseStudyMediaBlock[]
  cover?: string
  coverRow?: string[]
}

function toSlides({ images, layout = 'stack' }: CaseStudyMediaBlock) {
  const perSlide = PER_SLIDE[layout]
  return Array.from({ length: Math.ceil(images.length / perSlide) }, (_, index) =>
    images.slice(index * perSlide, (index + 1) * perSlide),
  )
}

function CaseStudy({ title, tag, description, meta, media, cover, coverRow }: CaseStudyProps) {
  const allImages = media.flatMap((block) => block.images)
  const coverImages = coverRow
    ? allImages.filter((image) => coverRow.includes(image.src))
    : [allImages.find((image) => image.src === cover) ?? allImages[0]]
  const otherSlides = media.flatMap((block) =>
    toSlides({ ...block, images: block.images.filter((image) => !coverImages.includes(image)) }),
  )

  return (
    <article className='case-study'>
      <div>
        <h2 className='case-study__heading'>
          <span className='case-study__title'>{title}</span>
          <span className='case-study__tag'>{tag}</span>
        </h2>
        <Cover slides={[coverImages, ...otherSlides]} loading='lazy' label={`${title} images`} />
      </div>

      <CaseStudyMeta items={meta} />

      <div className='case-study__description'>
        {description.map((paragraph, index) => (
          <div key={index}>{paragraph}</div>
        ))}
      </div>
    </article>
  )
}

export default CaseStudy
