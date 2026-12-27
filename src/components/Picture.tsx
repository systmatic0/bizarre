import type { CSSProperties } from 'react'

export type PictureImage = {
  src: string
  alt: string
  srcSet?: string
  still?: string
  position?: string
  /** Shows the whole image, with this colour filling the space around it. */
  backdrop?: string
  video?: { src: string; type: string; media?: string }[]
}

const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const IMAGE_SIZES = '(max-width: 640px) calc(100vw - 50px), 782px'

function Picture({ image, className, loading }: { image: PictureImage; className?: string; loading?: 'lazy' }) {
  const style: CSSProperties = {
    objectPosition: image.position,
    ...(image.backdrop && { objectFit: 'contain', background: image.backdrop }),
  }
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

export default Picture
