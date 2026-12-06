'use client'

import { useState } from 'react'
import { NEW_ASSETS, type HomeV1Content } from '@/lib/home-v1-data'
import { ChevronDownIcon } from './Icons'
import { PrimaryButton } from './PrimaryButton'

interface FaqSectionProps {
  data: HomeV1Content['faq']
}

export function FaqSection({ data }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx))
  }

  return (
    <section className="section_faq">
      <div className="container-main">
        <div className="faq-wrapper">
          <div className="faq-left">
            <div className="section-header">
              <div className="section-eyebrow">
                <div className="section-eyebrow-dot" />
                <div className="section-eyebrow-text">{data.eyebrow}</div>
              </div>
              <h2 className="heading-style-2">{data.title}</h2>
            </div>

            <div className="faq-visit-card">
              <div className="faq-visit-image-wrapper">
                <img
                  src={NEW_ASSETS.hotelLobby}
                  loading="lazy"
                  width={900}
                  height={540}
                  alt={data.visitAlt}
                  className="faq-visit-image"
                />
                <div className="faq-visit-button">
                  <PrimaryButton label={data.visitCta} href={data.visitHref ?? '/contact'} variant="white" />
                </div>
              </div>
              <div className="faq-visit-text">{data.visitText}</div>
            </div>
          </div>

          <div className="faq-list">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <div key={item.question} className="faq-item">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    className="faq-question"
                    onClick={() => toggleItem(idx)}
                  >
                    <span className="faq-question-text">{item.question}</span>
                    <span aria-hidden="true" className="faq-icon">
                      <span className={`faq-icon-bg${isOpen ? ' is-open' : ''}`} />
                      <ChevronDownIcon className={`faq-icon-svg${isOpen ? ' is-open' : ''}`} />
                    </span>
                  </button>

                  <div className={`faq-answer-grid${isOpen ? ' is-open' : ''}`}>
                    <div className="faq-answer-inner">
                      <p className="faq-answer-text">{item.answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
