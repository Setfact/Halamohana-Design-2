'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { HomeV1Content } from '@/lib/home-v1-data'
import { SliderArrowLeftIcon, SliderArrowRightIcon } from './Icons'
import { PrimaryButton } from './PrimaryButton'

interface ExperiencesSectionProps {
  data: HomeV1Content['experiences']
}

export function ExperiencesSection({ data }: ExperiencesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(1)
  const [stepPx, setStepPx] = useState(0)
  const maskRef = useRef<HTMLDivElement>(null)
  const dragStartX = useRef<number | null>(null)

  const measure = useCallback(() => {
    const mask = maskRef.current
    if (!mask) return
    const firstSlide = mask.querySelector<HTMLElement>('.services-slide')
    if (!firstSlide) return
    const style = window.getComputedStyle(firstSlide)
    const marginRight = parseFloat(style.marginRight) || 0
    setStepPx(firstSlide.getBoundingClientRect().width + marginRight)
  }, [])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  const total = data.slides.length
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total)
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total)

  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX
  }

  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return
    const delta = e.clientX - dragStartX.current
    dragStartX.current = null
    if (Math.abs(delta) > 40) {
      if (delta < 0) goNext()
      else goPrev()
    }
  }

  return (
    <section className="section_services">
      <div className="container-main">
        <div className="services-wrapper">
          <div className="services-header">
            <div className="section-header is-center">
              <div className="section-eyebrow">
                <div className="section-eyebrow-dot is-green" />
                <div className="section-eyebrow-text is-green">{data.eyebrow}</div>
              </div>
              <h2 className="heading-style-2">{data.title}</h2>
              <p className="services-header-sub">{data.subtitle}</p>
            </div>
          </div>

          <div className="services-carousel">
            <div
              className="services-slider"
              role="region"
              aria-roledescription="carousel"
              aria-label={data.carouselLabel}
            >
              <div
                ref={maskRef}
                className="services-slider-mask"
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
              >
                <div
                  className="services-slider-track"
                  style={{
                    transform: stepPx ? `translate3d(-${activeIndex * stepPx}px, 0, 0)` : undefined,
                  }}
                >
                  {data.slides.map((slide, idx) => (
                    <div key={slide.title} className="services-slide" aria-hidden={idx !== activeIndex}>
                      <div className="services-image-wrapper is-slide">
                        <img
                          src={slide.image}
                          loading="lazy"
                          width={1400}
                          height={900}
                          alt={slide.alt}
                          className="services-image"
                        />
                        <div className="services-image-overlay" />
                        <div className="services-frosted-card">
                          <div className="services-frosted-top">
                            <div className="services-frosted-tag">{slide.tag}</div>
                            <h3 className="services-frosted-title">{slide.title}</h3>
                            <p className="services-frosted-text">{slide.text}</p>
                          </div>
                          <Link href={slide.href} className="services-frosted-link">
                            <span>{slide.ctaLabel}</span>
                            <span aria-hidden="true">→</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                aria-label={data.prevLabel}
                className="services-slider-arrow is-left"
                onClick={goPrev}
              >
                <SliderArrowLeftIcon />
              </button>

              <button
                type="button"
                aria-label={data.nextLabel}
                className="services-slider-arrow is-right"
                onClick={goNext}
              >
                <SliderArrowRightIcon />
              </button>

              <div className="services-slider-dots" role="tablist" aria-label={data.dotsLabel}>
                {data.slides.map((slide, idx) => (
                  <button
                    key={slide.title}
                    type="button"
                    role="tab"
                    aria-label={`${idx + 1}: ${slide.title}`}
                    aria-selected={activeIndex === idx}
                    className={`services-slider-dot${activeIndex === idx ? ' is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  />
                ))}
              </div>
            </div>

            <div className="services-body">
              <PrimaryButton label={data.ctaLabel} href={data.ctaHref} variant="green" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
