'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Images, MapPin, Phone } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import type { HomeLanguage } from '@/lib/home-copy'
import { homeV1Data } from '@/lib/home-v1-data'
import { propertiesV2Data, type PropertyShowcaseItem } from '@/lib/properties-v2-data'
import { initialProjects, useCMSState } from '@/lib/cms-store'
import type { ProjectItem } from '@/lib/cms-types'
import { FooterV1Section } from '@/components/home-v1/FooterV1Section'
import { PrimaryButton } from '@/components/home-v1/PrimaryButton'
import { PropertyLightbox } from './PropertyLightbox'
import '../home-v1/home-v1.css'
import './properties-v2.css'

gsap.registerPlugin(ScrollTrigger)

interface PropertiesV2ShellProps {
  language: HomeLanguage
}

export function PropertiesV2Shell({ language }: PropertiesV2ShellProps) {
  const [lightboxState, setLightboxState] = useState<{
    property: PropertyShowcaseItem
    index: number
  } | null>(null)

  const pageRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const lenisRef = useRef<Lenis | null>(null)

  const content = propertiesV2Data[language]
  const footerData = homeV1Data[language].footer
  const homeHref = language === 'id' ? '/?lang=id' : '/'

  const [cmsProjects, , projectsHydrated] = useCMSState<ProjectItem[]>('projects', initialProjects)

  const liveProperties = projectsHydrated
    ? content.properties
        .map((prop) => {
          const match = cmsProjects.find((p) => p.slug === prop.id)
          if (!match) return prop
          if (!match.visibility) return null
          const initialMatch = initialProjects.find((p) => p.slug === prop.id)
          const isModified =
            initialMatch &&
            (match.title !== initialMatch.title ||
              match.description !== initialMatch.description ||
              match.image !== initialMatch.image)
          if (!isModified) return prop
          return {
            ...prop,
            name: match.title,
            pitch: match.description || prop.pitch,
            gallery: prop.gallery.map((photo, idx) =>
              idx === 0 && match.image ? { ...photo, src: match.image } : photo
            ),
          }
        })
        .filter((item): item is PropertyShowcaseItem => item !== null)
    : content.properties

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (lightboxState) lenis.stop()
    else lenis.start()
  }, [lightboxState])

  useEffect(() => {
    const root = pageRef.current
    const hero = heroRef.current
    if (!root || !hero) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis: Lenis | null = null
    let tickerFn: ((time: number) => void) | null = null

    if (!reducedMotion) {
      lenis = new Lenis({
        smoothWheel: true,
        lerp: 0.1,
        wheelMultiplier: 1,
        infinite: false,
      })
      lenisRef.current = lenis
      document.documentElement.classList.add('lenis')

      tickerFn = (time: number) => {
        lenis?.raf(time * 1000)
      }
      gsap.ticker.add(tickerFn)
      gsap.ticker.lagSmoothing(0)
      lenis.on('scroll', ScrollTrigger.update)
    }

    const ctx = gsap.context(() => {
      if (reducedMotion) return

      gsap.from('.prop-hero-copy > *', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      const bands = gsap.utils.toArray<HTMLElement>('[data-prop-band]')
      bands.forEach((band) => {
        const clips = band.querySelectorAll<HTMLElement>('[data-prop-clip]')
        if (clips.length) {
          gsap.fromTo(
            clips,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.95,
              stagger: 0.1,
              ease: 'power4.inOut',
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: band,
                start: 'top 80%',
                once: true,
              },
            }
          )
        }

        const reveals = band.querySelectorAll<HTMLElement>('[data-prop-reveal]')
        if (reveals.length) {
          gsap.fromTo(
            reveals,
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.07,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: band,
                start: 'top 82%',
                once: true,
              },
            }
          )
        }
      })

      const ctaCard = root.querySelector('.prop-cta-card')
      if (ctaCard) {
        gsap.fromTo(
          ctaCard,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: ctaCard,
              start: 'top 86%',
              once: true,
            },
          }
        )
      }
    }, root)

    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      window.cancelAnimationFrame(raf)
      ctx.revert()
      if (tickerFn) gsap.ticker.remove(tickerFn)
      lenis?.destroy()
      lenisRef.current = null
      document.documentElement.classList.remove('lenis')
    }
  }, [language])

  return (
    <>
      <div ref={pageRef} lang={language} className="hm-home-v1 hm-properties-v2">
        <main className="main-wrapper">
          {/* 1. Unobstructed Full-Bleed Family Lifestyle Banner */}
          <section ref={heroRef} className="prop-hero" aria-label={content.hero.breadcrumbCurrent}>
            <div className="prop-hero-media">
              <img
                src={content.hero.bgImage}
                loading="eager"
                fetchPriority="high"
                width={2106}
                height={747}
                alt={content.hero.bgAlt}
                className="prop-hero-bg"
              />
            </div>
          </section>

          {/* 1B. Minimalist Properties Intro Header */}
          <section className="prop-intro-band" aria-label={content.hero.title}>
            <div className="container-main">
              <div className="prop-hero-copy">
                <nav aria-label="Breadcrumb" className="prop-breadcrumb">
                  <Link href={homeHref}>{content.hero.breadcrumbHome}</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">{content.hero.breadcrumbCurrent}</span>
                </nav>

                <h1 className="prop-hero-title">{content.hero.title}</h1>
                <p className="prop-hero-subtitle">{content.hero.subtitle}</p>
              </div>
            </div>
          </section>

          {/* 2 & 3. Flagship Property Showcases (FOX Hotel Pekanbaru & PekanbaruXchange) */}
          {liveProperties.map((property) => {
            const isCoral = property.accent === 'coral'
            const isReversed = property.layout === 'reversed'
            const primaryPhoto = property.gallery[0]
            const secondaryPhoto = property.gallery[1]
            const tertiaryPhoto = property.gallery[2]

            return (
              <section
                key={property.id}
                id={property.id}
                data-prop-band=""
                className={`prop-band${isReversed ? ' is-ivory' : ''}`}
                aria-label={property.name}
              >
                <div className="container-main">
                  {/* Minimalist Title + Official Website Redirect CTA Bar */}
                  <div className="prop-header-bar" data-prop-reveal="">
                    <div className="prop-header-left">
                      <span className={`prop-category-label${isCoral ? ' is-coral' : ''}`}>
                        {property.category}
                      </span>

                      <div className="prop-title-row">
                        {property.logoSrc ? (
                          <img
                            src={property.logoSrc}
                            loading="lazy"
                            width={140}
                            height={52}
                            alt={property.name}
                            className="prop-brand-logo"
                          />
                        ) : null}
                        <h2 className="prop-title">{property.name}</h2>
                      </div>

                      <div className="prop-meta-row">
                        <span className="prop-meta-item">
                          <MapPin size={15} strokeWidth={1.7} aria-hidden="true" />
                          <span>{property.location}</span>
                        </span>
                        <a href={property.phoneHref} className="prop-meta-link">
                          <Phone size={14} strokeWidth={1.7} aria-hidden="true" />
                          <span>{property.phone}</span>
                        </a>
                      </div>
                    </div>

                    <div className="prop-header-actions">
                      <a
                        href={property.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`prop-external-cta${isCoral ? ' is-coral' : ''}`}
                      >
                        <span>{property.websiteLabel}</span>
                        <ArrowUpRight size={17} strokeWidth={1.85} aria-hidden="true" />
                      </a>
                      <span className="prop-cta-hint">{property.websiteHint}</span>
                    </div>
                  </div>

                  {/* Asymmetric 3-Photo Architectural Mosaic */}
                  <div className={`prop-mosaic${isReversed ? ' is-reversed' : ''}`}>
                    <button
                      type="button"
                      className="prop-tile is-primary"
                      data-prop-clip=""
                      aria-label={primaryPhoto.caption}
                      onClick={() => setLightboxState({ property, index: 0 })}
                    >
                      <img
                        src={primaryPhoto.src}
                        loading={isReversed ? 'lazy' : 'eager'}
                        width={1536}
                        height={1024}
                        alt={primaryPhoto.alt}
                        className="prop-tile-img"
                      />
                      <span className="prop-tile-caption">{primaryPhoto.caption}</span>
                    </button>

                    <button
                      type="button"
                      className="prop-tile"
                      data-prop-clip=""
                      aria-label={secondaryPhoto.caption}
                      onClick={() => setLightboxState({ property, index: 1 })}
                    >
                      <img
                        src={secondaryPhoto.src}
                        loading="lazy"
                        width={1448}
                        height={1086}
                        alt={secondaryPhoto.alt}
                        className="prop-tile-img"
                      />
                      <span className="prop-tile-caption">{secondaryPhoto.caption}</span>
                    </button>

                    <button
                      type="button"
                      className="prop-tile"
                      data-prop-clip=""
                      aria-label={`${tertiaryPhoto.caption} — ${property.morePhotosLabel}`}
                      onClick={() => setLightboxState({ property, index: 2 })}
                    >
                      <img
                        src={tertiaryPhoto.src}
                        loading="lazy"
                        width={1448}
                        height={1086}
                        alt={tertiaryPhoto.alt}
                        className="prop-tile-img"
                      />
                      <span className="prop-tile-caption">{tertiaryPhoto.caption}</span>
                      <span className="prop-more-pill" aria-hidden="true">
                        <Images size={14} strokeWidth={1.8} />
                        <span>{property.morePhotosLabel}</span>
                      </span>
                    </button>
                  </div>

                  {/* Concise Editorial Pitch + 4 Clean Tabular Highlights */}
                  <div className="prop-details-grid" data-prop-reveal="">
                    <div className="prop-pitch-col">
                      <p className="prop-pitch-text">{property.pitch}</p>
                      <div className="prop-tags-row">
                        {property.tags.map((tag) => (
                          <span key={tag} className="prop-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="prop-specs-col">
                      <div className="prop-highlights-strip">
                        {property.highlights.map((item) => (
                          <div key={item.label} className="prop-highlight-cell">
                            <div className="prop-highlight-val">{item.value}</div>
                            <div className="prop-highlight-label">{item.label}</div>
                          </div>
                        ))}
                      </div>

                      <a
                        href={property.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`prop-inline-redirect${isCoral ? ' is-coral' : ''}`}
                      >
                        <span>{property.websiteHint}</span>
                        <ArrowUpRight size={15} strokeWidth={1.85} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </section>
            )
          })}

          {/* 4. Compact Partnership & Leasing Inquiry CTA Band */}
          <section className="prop-cta-section" aria-label={content.partnershipCta.title}>
            <div className="container-main">
              <div className="prop-cta-card">
                <div className="prop-cta-copy">
                  <h2 className="prop-cta-title">{content.partnershipCta.title}</h2>
                  <p className="prop-cta-sub">{content.partnershipCta.subtitle}</p>
                  <div className="prop-cta-addr">
                    <MapPin size={15} strokeWidth={1.7} aria-hidden="true" />
                    <span>{content.partnershipCta.address}</span>
                  </div>
                </div>

                <div className="prop-cta-actions">
                  <PrimaryButton
                    label={content.partnershipCta.primaryLabel}
                    href={content.partnershipCta.primaryHref}
                    variant="white"
                  />
                  <PrimaryButton
                    label={content.partnershipCta.secondaryLabel}
                    href={content.partnershipCta.secondaryHref}
                    variant="outline-white"
                  />
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* 5. Unified Clean Light Corporate Footer */}
        <FooterV1Section data={footerData} />
      </div>

      <PropertyLightbox
        property={lightboxState?.property ?? null}
        activeIndex={lightboxState?.index ?? 0}
        labels={content.lightbox}
        onChangeIndex={(next) =>
          setLightboxState((prev) => (prev ? { ...prev, index: next } : null))
        }
        onClose={() => setLightboxState(null)}
      />
    </>
  )
}
