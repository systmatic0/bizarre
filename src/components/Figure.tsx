import '../styles/Figure.css'

type FigureProps = {
  images: { src: string; alt: string }[]
  caption?: string
  // How several images share the width. 'split' is two thirds, one third.
  layout?: 'stack' | 'grid-3' | 'split'
}

// Images across the width of a case study's card. Design images, so they stay
// in place: nothing opens at full size.
function Figure({ images, caption, layout = 'stack' }: FigureProps) {
  return (
    <figure className='figure'>
      <div className={`figure__images figure__images--${layout}`}>
        {images.map((image) => (
          <div key={image.src} className='figure__image'>
            <img src={image.src} alt={image.alt} loading='lazy' />
          </div>
        ))}
      </div>
      {caption && <figcaption className='figure__caption'>{caption}</figcaption>}
    </figure>
  )
}

export default Figure
