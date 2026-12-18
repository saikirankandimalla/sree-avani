'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const images = [
  { src: '/project-plots.png', alt: 'Aerial illustration of a planned plotted community with tree-lined roads', caption: 'Illustrative plotted community concept' },
  { src: '/hero-property.png', alt: 'Tree-lined road through a planned residential development at golden hour', caption: 'Illustrative residential streetscape' },
  { src: '/community-park.png', alt: 'Landscaped park and walking path in a residential community', caption: 'Illustrative community landscape' },
  { src: '/yadadri-farms.png', alt: 'Rows of fruit trees on farm land in Telangana', caption: 'Illustrative farm land concept' },
]

export function ProjectGallery() {
  const [active, setActive] = useState<number | null>(null)
  const touchStart = useRef<number | null>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const move = (direction: number) => setActive((current) => current === null ? null : (current + direction + images.length) % images.length)

  useEffect(() => {
    if (active === null) return
    closeButton.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === 'ArrowRight') move(1)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [active])

  return <>
    <div className="gallery-grid">{images.map((image, index) => <button className="gallery-tile" type="button" key={image.src} onClick={() => setActive(index)} aria-label={`Open image: ${image.caption}`}><Image src={image.src} alt={image.alt} width={700} height={460} /><span>{image.caption}</span></button>)}</div>
    {active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Project image gallery" onClick={() => setActive(null)} onTouchStart={(event) => { touchStart.current = event.changedTouches[0]?.clientX ?? null }} onTouchEnd={(event) => { const end = event.changedTouches[0]?.clientX; if (touchStart.current !== null && end !== undefined && Math.abs(end - touchStart.current) > 45) move(end < touchStart.current ? 1 : -1); touchStart.current = null }}>
      <button ref={closeButton} className="lightbox-close" type="button" aria-label="Close image gallery" onClick={() => setActive(null)}><X /></button>
      <button className="lightbox-arrow lightbox-prev" type="button" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); move(-1) }}><ChevronLeft /></button>
      <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}><Image src={images[active].src} alt={images[active].alt} fill sizes="90vw" /><figcaption>{images[active].caption} <span>{active + 1} / {images.length}</span></figcaption></figure>
      <button className="lightbox-arrow lightbox-next" type="button" aria-label="Next image" onClick={(event) => { event.stopPropagation(); move(1) }}><ChevronRight /></button>
    </div>}
  </>
}
