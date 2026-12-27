import Picture, { type PictureImage } from './Picture'
import '../styles/Figure.css'

type FigureProps = {
  images: PictureImage[]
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
            <Picture image={image} loading={isEager ? undefined : 'lazy'} />
          </div>
        ))}
      </div>
      {caption && <figcaption className='figure__caption'>{caption}</figcaption>}
    </figure>
  )
}

export default Figure
