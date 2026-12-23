import { useEffect, useMemo, useRef, useState } from 'react'
import ImageViewer from '../components/ImageViewer'
import PageHeader from '../components/PageHeader'
import '../styles/Shots.css'

type PhotoCategory = 'color' | 'bw'

const colorPhotos = Array.from({ length: 27 }, (_, index) => ({
  src: `/film/color/image-${index + 1}.jpg`,
  thumb: `/film/color/thumb/image-${index + 1}.webp`,
  alt: `Color photo ${index + 1}`,
}))

const blackAndWhitePhotos = Array.from({ length: 19 }, (_, index) => ({
  src: `/film/bw/image-${index + 1}.jpg`,
  thumb: `/film/bw/thumb/image-${index + 1}.webp`,
  alt: `Black and white photo ${index + 1}`,
}))

function Shots() {
  const [activeCategory, setActiveCategory] = useState<PhotoCategory>('color')
  const [viewedIndex, setViewedIndex] = useState<number | null>(null)
  const isOpenedByPointer = useRef(false)

  const visiblePhotos = useMemo(
    () => (activeCategory === 'color' ? colorPhotos : blackAndWhitePhotos),
    [activeCategory],
  )

  useEffect(() => {
    document.body.classList.toggle('photos-page--desaturated', activeCategory === 'bw')

    return () => {
      document.body.classList.remove('photos-page--desaturated')
    }
  }, [activeCategory])

  const filters: { value: PhotoCategory; label: string }[] = [
    { value: 'color', label: 'Color' },
    { value: 'bw', label: 'B&W' },
  ]

  return (
    <div className='home-page shots-page'>
      <PageHeader hasBack={false} />

      <div className='shots-intro'>
        <h1>Photos</h1>
        <p>I take my shots on a film.</p>
      </div>

      <div className='home-links shots-filter' role='tablist' aria-label='Photo categories'>
        {filters.map((filter) => (
          <button
            key={filter.value}
            type='button'
            role='tab'
            aria-selected={activeCategory === filter.value}
            className={`home-links__pill shots-filter__button${activeCategory === filter.value ? ' is-active' : ''}`}
            onClick={() => {
              setActiveCategory(filter.value)
              setViewedIndex(null)
            }}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <section className='shots-grid' aria-label='Photos' aria-live='polite'>
        {visiblePhotos.map((photo, index) => (
          <button
            key={photo.src}
            type='button'
            className='shots-grid__photo shiny-edge'
            aria-label={`View full size: ${photo.alt}`}
            onClick={(event) => {
              isOpenedByPointer.current = event.detail > 0
              setViewedIndex(index)
            }}
          >
            <img src={photo.thumb} alt='' width={600} height={900} loading={index < 6 ? 'eager' : 'lazy'} />
          </button>
        ))}
      </section>

      {viewedIndex !== null && (
        <ImageViewer
          images={visiblePhotos}
          index={viewedIndex}
          onChange={setViewedIndex}
          onClose={() => {
            setViewedIndex(null)
            if (isOpenedByPointer.current) requestAnimationFrame(() => (document.activeElement as HTMLElement | null)?.blur())
          }}
        />
      )}
    </div>
  )
}

export default Shots
