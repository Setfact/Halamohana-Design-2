'use client'

import { NEW_ASSETS, type HomeV1Content } from '@/lib/home-v1-data'
import { PrimaryButton } from './PrimaryButton'

interface HeroSectionProps {
  data: HomeV1Content['hero']
}

export function HeroSection({ data }: HeroSectionProps) {
  return (
    <section data-hero-scroll="" className="section_hero">
      <div data-hero-media="" className="hero-media">
        <img
          src={NEW_ASSETS.mallFacade}
          loading="eager"
          fetchPriority="high"
          width={1920}
          height={1280}
          alt={data.bgAlt}
          className="hero-background-image"
        />
        <div className="hero-overlay" />
        <div data-hero-frame="y" className="hero-frame-bar hero-frame-bar--top" aria-hidden="true" />
        <div data-hero-frame="y" className="hero-frame-bar hero-frame-bar--bottom" aria-hidden="true" />
        <div data-hero-frame="x" className="hero-frame-bar hero-frame-bar--left" aria-hidden="true" />
        <div data-hero-frame="x" className="hero-frame-bar hero-frame-bar--right" aria-hidden="true" />
      </div>

      <div className="container-main">
        <div className="hero-wrapper">
          <div className="hero-content">
            <div className="hero-heading-block">
              <h1 className="heading-style-1 text-color-white">{data.title}</h1>
              <p className="hero-subtitle">{data.subtitle}</p>
            </div>
            <div className="hero-button-block">
              <PrimaryButton label={data.ctaLabel} href={data.ctaHref} variant="white" />
              <PrimaryButton label={data.secondaryCtaLabel} href={data.secondaryCtaHref} variant="outline-white" />
            </div>
          </div>
        </div>
      </div>

      <div data-marquee="70" className="hero-wordmark-wrapper" aria-hidden="true">
        <div data-marquee-track="" className="marquee-track">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="heading-style-display text-color-white marquee-item">
              <span>{data.wordmark}</span>
              <span className="hero-marquee-dot" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
