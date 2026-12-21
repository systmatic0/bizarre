import { useLayoutEffect, useRef, type KeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import '../styles/ImageViewer.css'

type ImageViewerProps = {
  images: { src: string; alt: string; video?: string }[]
  index: number
  onChange: (index: number) => void
  onClose: () => void
}

// One image at full size, over the page. A modal <dialog>, so Escape, focus
// and sitting above everything else are the browser's job.
function ImageViewer({ images, index, onChange, onClose }: ImageViewerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)

  // Layout effect: its cleanup runs while the dialog is still in the page.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    // Closed rather than just removed, so focus returns to the clicked image.
    return () => dialog?.close()
  }, [])

  const image = images[index]
  const hasMany = images.length > 1
  const step = (by: number) => onChange((index + by + images.length) % images.length)

  const handleKeyDown = (event: KeyboardEvent) => {
    if (!hasMany) return
    if (event.key === 'ArrowLeft') step(-1)
    if (event.key === 'ArrowRight') step(1)
  }

  return (
    <dialog
      ref={dialogRef}
      className='image-viewer'
      aria-label={image.alt}
      onKeyDown={handleKeyDown}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      // Anywhere that isn't one of the arrows.
      onClick={onClose}
    >
      {image.video ? (
        <video key={image.src} src={image.video} poster={image.src} aria-label={image.alt} autoPlay muted loop playsInline />
      ) : (
        <img key={image.src} src={image.src} alt={image.alt} />
      )}
      <button type='button' className='image-viewer__button image-viewer__button--close' aria-label='Close'>
        <X size={20} aria-hidden='true' />
      </button>
      {hasMany &&
        [-1, 1].map((by) => (
          <button
            key={by}
            type='button'
            className={`image-viewer__button image-viewer__button--${by < 0 ? 'previous' : 'next'}`}
            aria-label={by < 0 ? 'Previous image' : 'Next image'}
            onClick={(event) => {
              event.stopPropagation()
              step(by)
            }}
          >
            {by < 0 ? <ChevronLeft size={20} aria-hidden='true' /> : <ChevronRight size={20} aria-hidden='true' />}
          </button>
        ))}
    </dialog>
  )
}

export default ImageViewer
