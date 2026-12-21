import { useState } from 'react'
import ImageViewer from './ImageViewer'
import '../styles/Figure.css'

type FigureProps = {
  images: { src: string; alt: string }[]
  caption?: string
  // How several images share the width. 'split' is two thirds, one third.
  layout?: 'stack' | 'grid-3' | 'split'
}

// Images across the width of a case study's card. Clicking one opens it at full
// size.
function Figure({ images, caption, layout = 'stack' }: FigureProps) {
  const [viewedIndex, setViewedIndex] = useState<number | null>(null)

  return (
    <figure className='figure'>
      <div className={`figure__images figure__images--${layout}`}>
        {images.map((image, index) => (
          <button
            key={image.src}
            type='button'
            className='figure__image'
            aria-label={`View full size: ${image.alt}`}
            onClick={() => setViewedIndex(index)}
          >
            <img src={image.src} alt='' loading='lazy' />
          </button>
        ))}
      </div>
      {caption && <figcaption className='figure__caption'>{caption}</figcaption>}
      {viewedIndex !== null && (
        <ImageViewer
          images={images}
          index={viewedIndex}
          onChange={setViewedIndex}
          onClose={() => setViewedIndex(null)}
        />
      )}
    </figure>
  )
}

export default Figure
