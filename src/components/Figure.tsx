import '../styles/Figure.css'

type FigureProps = {
  images: { src: string; alt: string }[]
  caption?: string
  layout?: 'stack' | 'grid-3' | 'split'
  isEager?: boolean
}

function Figure({ images, caption, layout = 'stack', isEager }: FigureProps) {
  return (
    <figure className='figure'>
      <div className={`figure__images figure__images--${layout}`}>
        {images.map((image) => (
          <div key={image.src} className='figure__image'>
            <img src={image.src} alt={image.alt} loading={isEager ? 'eager' : 'lazy'} />
          </div>
        ))}
      </div>
      {caption && <figcaption className='figure__caption'>{caption}</figcaption>}
    </figure>
  )
}

export default Figure
