'use client'

import { useEffect, useRef, useState } from 'react'
import type { HomeV1Content } from '@/lib/home-v1-data'

interface LookbookDialogProps {
  open: boolean
  onClose: () => void
  data: HomeV1Content['projects']
}

export function LookbookDialog({ open, onClose, data }: LookbookDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [frameIndex, setFrameIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const frames = data.lookbookFrames

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open) {
      setFrameIndex(0)
      setPaused(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    if (!open || paused) return
    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frames.length)
    }, 3800)
    return () => window.clearInterval(timer)
  }, [open, paused, frames.length])

  const goPrev = () => setFrameIndex((prev) => (prev - 1 + frames.length) % frames.length)
  const goNext = () => setFrameIndex((prev) => (prev + 1) % frames.length)
  const current = frames[frameIndex]

  return (
    <dialog
      ref={dialogRef}
      className="hm-reel-dialog"
      aria-label={data.lookbookTitle}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
    >
      <div
        data-lenis-prevent=""
        className="hm-reel-modal"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        <button
          type="button"
          aria-label={data.lookbookClose}
          className="hm-reel-modal-close"
          onClick={onClose}
        >
          {data.lookbookClose} ✕
        </button>

        <div className="hm-reel-modal-stage">
          {frames.map((frame, idx) => (
            <img
              key={frame.label}
              src={frame.src}
              alt={frame.alt}
              width={1600}
              height={1000}
              loading="lazy"
              className={`hm-reel-modal-image${idx === frameIndex ? ' is-current' : ''}`}
            />
          ))}
          <div className="hm-reel-modal-scrim" aria-hidden="true" />
          <div className="hm-reel-modal-bar">
            <div>{current.caption}</div>
            <div>{current.label}</div>
          </div>
        </div>

        <div className="hm-reel-modal-controls">
          <button type="button" className="hm-reel-ctrl-btn" onClick={goPrev}>
            ← {data.lookbookPrev}
          </button>
          <button type="button" className="hm-reel-ctrl-btn" onClick={() => setPaused((p) => !p)}>
            {paused ? data.lookbookResume : data.lookbookPause}
          </button>
          <button type="button" className="hm-reel-ctrl-btn" onClick={goNext}>
            {data.lookbookNext} →
          </button>
        </div>
      </div>
    </dialog>
  )
}
