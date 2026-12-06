'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { HomeV1Content } from '@/lib/home-v1-data'

interface ApproachSectionProps {
  data: HomeV1Content['approach']
}

export function ApproachSection({ data }: ApproachSectionProps) {
  const [activeStep, setActiveStep] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 992px)', () => {
      ScrollTrigger.create({
        trigger: track,
        start: 'top center',
        end: 'bottom center',
        onUpdate: (self) => {
          const p = self.progress
          if (p < 0.34) setActiveStep(0)
          else if (p < 0.68) setActiveStep(1)
          else setActiveStep(2)
        },
      })
    })

    return () => mm.revert()
  }, [])

  const current = data.steps[activeStep]

  return (
    <section className="section_process">
      <div className="container-main">
        <div className="section-header is-narrow">
          <div className="section-eyebrow">
            <div className="section-eyebrow-dot is-green" />
            <div className="section-eyebrow-text is-green">{data.eyebrow}</div>
          </div>
          <h2 className="heading-style-2">{data.title}</h2>
        </div>

        <div className="process-pin">
          <div className="process-content">
            <div className="process-tabs">
              <div className="process-tabs-menu" role="tablist" aria-label={data.tablistLabel}>
                {data.steps.map((item, idx) => (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={activeStep === idx}
                    className={`process-tab-link${activeStep === idx ? ' is-active' : ''}`}
                    onClick={() => setActiveStep(idx)}
                  >
                    <span>{item.step}</span>
                  </button>
                ))}
              </div>

              <div className="process-tabs-content">
                <div key={current.step} role="tabpanel" className="process-step">
                  <h3 className="process-step-title">{current.title}</h3>
                  <div className="process-step-accent" aria-hidden="true" />
                  <p className="process-step-text">{current.text}</p>
                </div>
              </div>
            </div>

            <div className="process-image-wrapper">
              {data.steps.map((item, idx) => (
                <div
                  key={item.step}
                  className={`process-image-mask${idx <= activeStep ? ' is-active' : ''}`}
                  style={{ zIndex: idx + 1 }}
                >
                  <img
                    src={item.image}
                    loading="lazy"
                    width={1200}
                    height={900}
                    alt={item.alt}
                    className="process-image"
                  />
                </div>
              ))}
            </div>
          </div>

          <div ref={trackRef} aria-hidden="true" className="process-scroll-track">
            <div className="process-scroll-marker" />
            <div className="process-scroll-marker" />
            <div className="process-scroll-marker" />
          </div>
          <div aria-hidden="true" className="process-pin-spacer" />
        </div>
      </div>
    </section>
  )
}
