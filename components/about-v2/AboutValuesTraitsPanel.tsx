'use client'

import { useState } from 'react'
import { ArrowRight, Award, CheckCircle2, Compass, Layers, ShieldCheck, Users } from 'lucide-react'
import type { AboutV2Content, ValueItem } from '@/lib/about-v2-data'

interface AboutValuesTraitsPanelProps {
  data: AboutV2Content['coreValues']
}

function ValueIcon({ type }: { type: ValueItem['icon'] }) {
  switch (type) {
    case 'integrity':
      return <ShieldCheck size={19} strokeWidth={1.65} aria-hidden="true" />
    case 'development':
      return <Layers size={19} strokeWidth={1.65} aria-hidden="true" />
    case 'excellence':
      return <Award size={19} strokeWidth={1.65} aria-hidden="true" />
    case 'proactive':
      return <Compass size={19} strokeWidth={1.65} aria-hidden="true" />
    case 'accountability':
      return <CheckCircle2 size={19} strokeWidth={1.65} aria-hidden="true" />
    case 'teamwork':
      return <Users size={19} strokeWidth={1.65} aria-hidden="true" />
  }
}

export function AboutValuesTraitsPanel({ data }: AboutValuesTraitsPanelProps) {
  const [activeValueIdx, setActiveValueIdx] = useState(0)
  const [activeTraitIdx, setActiveTraitIdx] = useState(1) // Visionary spotlighted initially

  return (
    <div className="about-panel-stack">
      {/* 1. OUR CORE VALUES — Photo-Free Editorial Sticky Intro + Interactive Typographic Ledger */}
      <div className="about-values-showcase">
        <div className="about-values-intro" data-about-reveal="">
          <div className="section-eyebrow">
            <div className="section-eyebrow-dot" />
            <div className="section-eyebrow-text">{data.valuesEyebrow}</div>
          </div>
          <h2 className="heading-style-2">{data.valuesHeading}</h2>
          <p className="about-section-lead">{data.valuesLead}</p>
          <div className="about-values-rule" aria-hidden="true" />
          <div className="about-values-hint">{data.valuesInteractiveHint}</div>
        </div>

        <div className="about-ledger-list" role="list">
          {data.values.map((item, idx) => {
            const isActive = idx === activeValueIdx
            return (
              <div
                key={item.id}
                role="listitem"
                className={`about-ledger-row${isActive ? ' is-active' : ''}`}
                data-about-reveal=""
              >
                <button
                  type="button"
                  aria-expanded={isActive}
                  className="about-ledger-trigger"
                  onMouseEnter={() => setActiveValueIdx(idx)}
                  onFocus={() => setActiveValueIdx(idx)}
                  onClick={() => setActiveValueIdx(idx)}
                >
                  <span className="about-ledger-left">
                    <span className="about-ledger-icon">
                      <ValueIcon type={item.icon} />
                    </span>
                    <span className="about-ledger-title">{item.title}</span>
                  </span>
                  <span className="about-ledger-arrow" aria-hidden="true">
                    <ArrowRight size={18} strokeWidth={1.6} />
                  </span>
                </button>

                <div className="about-ledger-expand" aria-hidden={!isActive}>
                  <div className="about-ledger-expand-inner">
                    <p className="about-ledger-desc">{item.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 2. LEADERSHIP TRAITS — Deep Botanical Emerald Pavilion with 5 Sculptural Expanding Blades */}
      <div className="about-traits-pavilion" data-about-reveal="">
        <div className="about-traits-header">
          <div className="about-traits-header-left">
            <div className="section-eyebrow">
              <div className="section-eyebrow-dot is-white" />
              <div className="section-eyebrow-text is-white">{data.traitsEyebrow}</div>
            </div>
            <h2 className="heading-style-2 text-color-white">{data.traitsHeading}</h2>
          </div>
          <p className="about-traits-lead">{data.traitsLead}</p>
        </div>

        <div className="about-blades-strip" role="list">
          {data.traits.map((trait, idx) => {
            const isActive = idx === activeTraitIdx
            return (
              <button
                key={trait.id}
                type="button"
                role="listitem"
                aria-expanded={isActive}
                className={`about-blade${isActive ? ' is-active' : ''}`}
                onMouseEnter={() => setActiveTraitIdx(idx)}
                onFocus={() => setActiveTraitIdx(idx)}
                onClick={() => setActiveTraitIdx(idx)}
              >
                <span className="about-blade-accent" aria-hidden="true" />
                <span className="about-blade-marker" aria-hidden="true" />
                <span className="about-blade-content">
                  <span className="about-blade-title">{trait.title}</span>
                  <span className="about-blade-desc-wrap">
                    <span className="about-blade-desc">{trait.description}</span>
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
