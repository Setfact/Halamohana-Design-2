'use client'

import Link from 'next/link'
import { type KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import type { HomeLanguage } from '@/lib/home-copy'
import { ABOUT_TAB_IDS, aboutV2Data, type AboutTabId } from '@/lib/about-v2-data'
import { homeV1Data } from '@/lib/home-v1-data'
import { FooterV1Section } from '@/components/home-v1/FooterV1Section'
import { AboutEthicsPanel } from './AboutEthicsPanel'
import { AboutOverviewsPanel } from './AboutOverviewsPanel'
import { AboutStructurePanel } from './AboutStructurePanel'
import { AboutValuesTraitsPanel } from './AboutValuesTraitsPanel'
import { AboutVisionMissionPanel } from './AboutVisionMissionPanel'
import '../home-v1/home-v1.css'
import './about-v2.css'

gsap.registerPlugin(ScrollTrigger)

interface AboutV2ShellProps {
  language: HomeLanguage
}

function parseTabHash(rawHash: string): AboutTabId | null {
  const cleaned = rawHash.replace(/^#/, '').trim().toLowerCase()
  if (cleaned === 'overview' || cleaned === 'overviews') return 'overviews'
  if ((ABOUT_TAB_IDS as string[]).includes(cleaned)) return cleaned as AboutTabId
  return null
}

export function AboutV2Shell({ language }: AboutV2ShellProps) {
  const [activeTab, setActiveTab] = useState<AboutTabId>('overviews')
  const pageRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const tabButtonRefs = useRef<Partial<Record<AboutTabId, HTMLButtonElement | null>>>({})
  const lenisRef = useRef<Lenis | null>(null)

  const content = aboutV2Data[language]
  const footerData = homeV1Data[language].footer
  const homeHref = language === 'id' ? '/?lang=id' : '/'

  const scrollToStageTop = useCallback(() => {
    const stageEl = stageRef.current
    if (!stageEl) return
    const navOffset = 76
    const targetTop = Math.max(0, stageEl.getBoundingClientRect().top + window.scrollY - navOffset)
    if (window.scrollY > targetTop + 40) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetTop, { duration: 0.7 })
      } else {
        window.scrollTo({ top: targetTop, behavior: 'smooth' })
      }
    }
  }, [])

  const selectTab = useCallback(
    (nextTab: AboutTabId, options?: { updateHash?: boolean; scrollIfBelow?: boolean }) => {
      setActiveTab(nextTab)
      if (options?.updateHash !== false && typeof window !== 'undefined') {
        const url = new URL(window.location.href)
        url.hash = nextTab
        window.history.replaceState(null, '', url.pathname + url.search + url.hash)
      }
      if (options?.scrollIfBelow) {
        scrollToStageTop()
      }
    },
    [scrollToStageTop]
  )

  // Deep-link synchronization via URL hash (#overviews, #vision-mission, #core-values, #company-structure, #code-of-ethics)
  useEffect(() => {
    const applyHash = (shouldScroll: boolean) => {
      const parsed = parseTabHash(window.location.hash)
      if (!parsed) return
      setActiveTab(parsed)
      if (shouldScroll && stageRef.current) {
        window.requestAnimationFrame(() => {
          const targetTop = Math.max(0, (stageRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 76)
          window.scrollTo({ top: targetTop, behavior: 'smooth' })
        })
      }
    }

    applyHash(true)
    const onHashChange = () => applyHash(true)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // Lenis smooth scroll + Hero entrance & parallax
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

      gsap.from('.about-hero-copy > *', {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      gsap.from('.about-hero-watermark', {
        x: 32,
        opacity: 0,
        duration: 0.9,
        delay: 0.18,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      gsap.fromTo(
        '.about-hero-image',
        { yPercent: -5 },
        {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, root)

    return () => {
      ctx.revert()
      if (tickerFn) gsap.ticker.remove(tickerFn)
      lenis?.destroy()
      lenisRef.current = null
      document.documentElement.classList.remove('lenis')
    }
  }, [])

  // Per-tab GSAP choreography: staggered reveals, clip-path unmasks, stat counters, org-chart lines
  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      ScrollTrigger.refresh()
      return
    }

    const ctx = gsap.context(() => {
      const reveals = gsap.utils.toArray<HTMLElement>('[data-about-reveal]')
      if (reveals.length) {
        gsap.fromTo(
          reveals,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        )
      }

      const clips = gsap.utils.toArray<HTMLElement>('[data-about-clip]')
      if (clips.length) {
        gsap.fromTo(
          clips,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.92,
            stagger: 0.1,
            ease: 'power4.inOut',
            clearProps: 'clipPath',
          }
        )
      }

      const counters = gsap.utils.toArray<HTMLElement>('[data-about-counter]')
      counters.forEach((el) => {
        const target = Number(el.dataset.target ?? el.textContent ?? '0')
        if (!Number.isFinite(target) || target <= 0) return
        const state = { val: 0 }
        gsap.to(state, {
          val: target,
          duration: 1.35,
          ease: 'power3.out',
          onUpdate: () => {
            el.textContent = String(Math.round(state.val))
          },
        })
      })

      const yLines = gsap.utils.toArray<HTMLElement>('[data-about-line="y"]')
      if (yLines.length) {
        gsap.fromTo(
          yLines,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 0.55,
            stagger: 0.12,
            ease: 'power2.out',
            clearProps: 'transform',
          }
        )
      }

      const xLines = gsap.utils.toArray<HTMLElement>('[data-about-line="x"]')
      if (xLines.length) {
        gsap.fromTo(
          xLines,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.65,
            delay: 0.12,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        )
      }
    }, panel)

    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      window.cancelAnimationFrame(raf)
      ctx.revert()
    }
  }, [activeTab, language])

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    const total = content.tabs.length
    let nextIdx: number | null = null

    if (event.key === 'ArrowRight') nextIdx = (currentIdx + 1) % total
    else if (event.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + total) % total
    else if (event.key === 'Home') nextIdx = 0
    else if (event.key === 'End') nextIdx = total - 1

    if (nextIdx !== null) {
      event.preventDefault()
      const nextId = content.tabs[nextIdx].id
      selectTab(nextId, { updateHash: true, scrollIfBelow: true })
      tabButtonRefs.current[nextId]?.focus()
    }
  }

  return (
    <div ref={pageRef} lang={language} className="hm-home-v1 hm-about-v2">
      <main className="main-wrapper">
        {/* 1. Editorial Page Hero (Abodia Page-Hero Proportions) */}
        <section ref={heroRef} className="about-page-hero" aria-label={content.hero.title}>
          <div className="about-hero-media">
            <img
              src={content.hero.bgImage}
              loading="eager"
              fetchPriority="high"
              width={1920}
              height={1200}
              alt={content.hero.bgAlt}
              className="about-hero-image"
            />
            <div className="about-hero-scrim" aria-hidden="true" />
          </div>

          <div className="container-main">
            <div className="about-hero-inner">
              <div className="about-hero-copy">
                <nav aria-label="Breadcrumb" className="about-breadcrumb">
                  <Link href={homeHref}>{content.hero.breadcrumbHome}</Link>
                  <span aria-hidden="true">/</span>
                  <span className="about-breadcrumb-current">{content.hero.breadcrumbCurrent}</span>
                </nav>
                <div className="section-eyebrow">
                  <div className="section-eyebrow-dot is-white" />
                  <div className="section-eyebrow-text is-white">{content.hero.eyebrow}</div>
                </div>
                <h1 className="about-hero-title">{content.hero.title}</h1>
                <p className="about-hero-subtitle">{content.hero.subtitle}</p>
              </div>

              <div className="about-hero-watermark" aria-hidden="true">
                {content.hero.watermark}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Sticky Corporate Info 5-Tab Bar */}
        <div className="about-tabbar-shell">
          <div className="container-main">
            <div role="tablist" aria-label={content.tablistLabel} className="about-tablist">
              {content.tabs.map((tab, idx) => {
                const isActive = tab.id === activeTab
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabButtonRefs.current[tab.id] = el
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`tabpanel-${tab.id}`}
                    tabIndex={isActive ? 0 : -1}
                    className={`about-tab-btn${isActive ? ' is-active' : ''}`}
                    onClick={() => selectTab(tab.id, { updateHash: true, scrollIfBelow: true })}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  >
                    <span>{tab.label}</span>
                    <span className="about-tab-indicator" aria-hidden="true" />
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* 3. Corporate Info Stage & Active Tab Panel */}
        <section ref={stageRef} id="corporate-info" className="about-stage" aria-label={content.tablistLabel}>
          <div className="container-main">
            <div
              ref={panelRef}
              key={`${activeTab}-${language}`}
              role="tabpanel"
              id={`tabpanel-${activeTab}`}
              aria-labelledby={`tab-${activeTab}`}
            >
              {activeTab === 'overviews' && <AboutOverviewsPanel data={content.overviews} />}
              {activeTab === 'vision-mission' && (
                <AboutVisionMissionPanel data={content.visionMission} />
              )}
              {activeTab === 'core-values' && <AboutValuesTraitsPanel data={content.coreValues} />}
              {activeTab === 'company-structure' && (
                <AboutStructurePanel data={content.companyStructure} />
              )}
              {activeTab === 'code-of-ethics' && <AboutEthicsPanel data={content.codeOfEthics} />}
            </div>
          </div>
        </section>
      </main>

      {/* 4. Unified Clean Light Corporate Footer */}
      <FooterV1Section data={footerData} />
    </div>
  )
}
