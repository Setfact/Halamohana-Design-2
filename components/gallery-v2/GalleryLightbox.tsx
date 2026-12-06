'use client'

import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryV2Content } from '@/lib/gallery-v2-data'

export interface GalleryLightboxSlide {
  id: string
  src: string
  width: number
  height: number
  title: string
  alt: string
  description: string
  meta: string
}

interface GalleryLightboxProps {
  slides: GalleryLightboxSlide[]
  activeIndex: number | null
  labels: GalleryV2Content['lightbox']
  onChangeIndex: (next: number) => void
  onClose: () => void
}

export function GalleryLightbox({
  slides,
  activeIndex,
  labels,
  onChangeIndex,
  onClose,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const isOpen = activeIndex !== null && slides.length > 0

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen) {
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || activeIndex === null) return
    const total = slides.length
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onChangeIndex((activeIndex + 1) % total)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onChangeIndex((activeIndex - 1 + total) % total)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, activeIndex, slides.length, onChangeIndex])

  if (!isOpen || activeIndex === null) {
    return <dialog ref={dialogRef} className="hm-gal-lightbox" />
  }

  const total = slides.length
  const safeIdx = ((activeIndex % total) + total) % total
  const current = slides[safeIdx]

  return (
    <dialog
      ref={dialogRef}
      className="hm-gal-lightbox"
      aria-label={`${labels.dialogLabel}: ${current.title}`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="hm-gal-lightbox-inner">
        <div className="hm-gal-lightbox-bar">
          <div className="hm-gal-lightbox-heading">
            <h3 className="hm-gal-lightbox-title">{current.title}</h3>
            <span className="hm-gal-lightbox-tag">{current.meta}</span>
          </div>
          <button
            type="button"
            className="hm-gal-lightbox-close"
            aria-label={labels.closeLabel}
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="hm-gal-lightbox-stage">
          <img
            key={current.id}
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            className="hm-gal-lightbox-img"
          />

          {total > 1 && (
            <>
              <button
                type="button"
                className="hm-gal-lightbox-nav is-prev"
                aria-label={labels.prevLabel}
                onClick={() => onChangeIndex((safeIdx - 1 + total) % total)}
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="hm-gal-lightbox-nav is-next"
                aria-label={labels.nextLabel}
                onClick={() => onChangeIndex((safeIdx + 1) % total)}
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="hm-gal-lightbox-foot">
          <p className="hm-gal-lightbox-desc">{current.description}</p>
          {total > 1 && (
            <div className="hm-gal-lightbox-progress" aria-hidden="true">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  tabIndex={-1}
                  className={`hm-gal-lightbox-seg${idx === safeIdx ? ' is-active' : ''}`}
                  onClick={() => onChangeIndex(idx)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}
