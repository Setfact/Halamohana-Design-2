'use client'

import { useEffect, useRef } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { PropertiesV2Content, PropertyShowcaseItem } from '@/lib/properties-v2-data'

interface PropertyLightboxProps {
  property: PropertyShowcaseItem | null
  activeIndex: number
  labels: PropertiesV2Content['lightbox']
  onChangeIndex: (next: number) => void
  onClose: () => void
}

export function PropertyLightbox({
  property,
  activeIndex,
  labels,
  onChangeIndex,
  onClose,
}: PropertyLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (property) {
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [property])

  useEffect(() => {
    if (!property) return
    const total = property.gallery.length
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
  }, [property, activeIndex, onChangeIndex])

  if (!property) {
    return <dialog ref={dialogRef} className="hm-prop-lightbox" />
  }

  const total = property.gallery.length
  const safeIdx = ((activeIndex % total) + total) % total
  const current = property.gallery[safeIdx]

  return (
    <dialog
      ref={dialogRef}
      className="hm-prop-lightbox"
      aria-label={property.name}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="hm-prop-lightbox-inner">
        <div className="hm-prop-lightbox-bar">
          <h3 className="hm-prop-lightbox-title">{property.name}</h3>
          <div className="hm-prop-lightbox-controls">
            <a
              href={property.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hm-prop-lightbox-visit"
            >
              <span>{labels.visitLabel}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="hm-prop-lightbox-close"
              aria-label={labels.closeLabel}
              onClick={onClose}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="hm-prop-lightbox-stage">
          <img
            src={current.src}
            alt={current.alt}
            width={1536}
            height={1024}
            className="hm-prop-lightbox-img"
          />

          <button
            type="button"
            className="hm-prop-lightbox-nav is-prev"
            aria-label={labels.prevLabel}
            onClick={() => onChangeIndex((safeIdx - 1 + total) % total)}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="hm-prop-lightbox-nav is-next"
            aria-label={labels.nextLabel}
            onClick={() => onChangeIndex((safeIdx + 1) % total)}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="hm-prop-lightbox-foot">
          <span>{current.caption}</span>
          <div className="hm-prop-lightbox-dots" aria-hidden="true">
            {property.gallery.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                tabIndex={-1}
                className={`hm-prop-lightbox-dot${idx === safeIdx ? ' is-active' : ''}`}
                onClick={() => onChangeIndex(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </dialog>
  )
}
