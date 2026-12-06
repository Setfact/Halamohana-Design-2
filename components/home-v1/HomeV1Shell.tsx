'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import type { HomeLanguage } from '@/lib/home-copy'
import { homeV1Data } from '@/lib/home-v1-data'
import { AboutSection } from './AboutSection'
import { ApproachSection } from './ApproachSection'
import { ExperiencesSection } from './ExperiencesSection'
import { FaqSection } from './FaqSection'
import { FooterV1Section } from './FooterV1Section'
import { GovernanceCareerSection } from './GovernanceCareerSection'
import { HeroSection } from './HeroSection'
import { InquirySection } from './InquirySection'
import { LookbookDialog } from './LookbookDialog'
import { NewsSection } from './NewsSection'
import { Preloader } from './Preloader'
import { ProjectsSection } from './ProjectsSection'
import './home-v1.css'

gsap.registerPlugin(ScrollTrigger)

interface HomeV1ShellProps {
  language: HomeLanguage
}

export function HomeV1Shell({ language }: HomeV1ShellProps) {
  const [lookbookOpen, setLookbookOpen] = useState(false)
  const lenisRef = useRef<Lenis | null>(null)
  const pageRef = useRef<HTMLDivElement>(null)
  const content = homeV1Data[language]

  const handleModalScrollLock = useCallback((locked: boolean) => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (locked) lenis.stop()
    else lenis.start()
  }, [])

  useEffect(() => {
    handleModalScrollLock(lookbookOpen)
  }, [lookbookOpen, handleModalScrollLock])

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
    return () => window.cancelAnimationFrame(raf)
  }, [language])

  useEffect(() => {
    const root = pageRef.current
    if (!root) return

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
      const mm = gsap.matchMedia()

      // 1. Continuous responsive marquees (Abodia choreography)
      mm.add('(min-width: 992px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.to('[data-marquee="70"] > [data-marquee-track]', {
          xPercent: -25,
          duration: 24,
          ease: 'none',
          repeat: -1,
        })
        gsap.to('[data-marquee="45"] > [data-marquee-track]', {
          xPercent: -33.333,
          duration: 28,
          ease: 'none',
          repeat: -1,
        })
      })

      mm.add('(min-width: 768px) and (max-width: 991px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.to('[data-marquee="70"] > [data-marquee-track]', {
          xPercent: -25,
          duration: 15,
          ease: 'none',
          repeat: -1,
        })
        gsap.to('[data-marquee="45"] > [data-marquee-track]', {
          xPercent: -33.333,
          duration: 23,
          ease: 'none',
          repeat: -1,
        })
      })

      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.to('[data-marquee="70"] > [data-marquee-track]', {
          xPercent: -25,
          duration: 9,
          ease: 'none',
          repeat: -1,
        })
        gsap.to('[data-marquee="45"] > [data-marquee-track]', {
          xPercent: -33.333,
          duration: 20,
          ease: 'none',
          repeat: -1,
        })
      })

      // 2. Real-data counters, architectural clip-path reveals & sticky Lookbook expansion
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const counters = gsap.utils.toArray<HTMLElement>('[data-counter-number]')
        if (counters.length) {
          gsap.from(counters, {
            textContent: 0,
            snap: { textContent: 1 },
            duration: 1.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: counters[0],
              start: 'top 88%',
              once: true,
            },
          })
        }

        gsap.fromTo(
          '.about-gallery > :nth-child(1)',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.25,
            ease: 'power4.inOut',
            clearProps: 'clipPath',
            scrollTrigger: { trigger: '.about-gallery > :nth-child(1)', start: 'top 88%', once: true },
          }
        )
        gsap.fromTo(
          '.about-gallery > :nth-child(3)',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.25,
            delay: 0.12,
            ease: 'power4.inOut',
            clearProps: 'clipPath',
            scrollTrigger: { trigger: '.about-gallery > :nth-child(3)', start: 'top 88%', once: true },
          }
        )
        gsap.fromTo(
          '.about-award-card',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            delay: 0.06,
            ease: 'power4.inOut',
            clearProps: 'clipPath',
            scrollTrigger: { trigger: '.about-award-card', start: 'top 88%', once: true },
          }
        )

        gsap.fromTo(
          '[data-proj-layer]:nth-child(1) .projects-featured-figure',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            delay: 0.08,
            ease: 'power4.inOut',
            clearProps: 'clipPath',
            scrollTrigger: { trigger: '[data-proj-stack]', start: 'top 84%', once: true },
          }
        )

        gsap.fromTo(
          '.career-media-wrap',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.2,
            ease: 'power4.inOut',
            clearProps: 'clipPath',
            scrollTrigger: { trigger: '.career-media-wrap', start: 'top 86%', once: true },
          }
        )

        gsap.fromTo(
          '.faq-visit-card',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            ease: 'power4.inOut',
            clearProps: 'clipPath',
            scrollTrigger: { trigger: '.faq-visit-card', start: 'top 88%', once: true },
          }
        )

        gsap.fromTo(
          '.section_blog .blog-card-image-wrapper',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            stagger: 0.12,
            ease: 'power4.inOut',
            clearProps: 'clipPath',
            scrollTrigger: { trigger: '.section_blog .blog-card', start: 'top 88%', once: true },
          }
        )

        // Sticky Architectural Lookbook scroll expansion (zero video)
        const lookbookTl = gsap.timeline({
          scrollTrigger: {
            trigger: '[data-showreel-reveal]',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.5,
          },
        })
        lookbookTl
          .to('.projects-reveal-block', { width: '100%', height: '100%', borderRadius: 0, ease: 'none', duration: 1 }, 0)
          .fromTo(
            '[data-showreel-word="left"]',
            { xPercent: 0, opacity: 1 },
            { xPercent: -140, opacity: 0, ease: 'power1.in', duration: 0.7 },
            0
          )
          .fromTo(
            '[data-showreel-word="right"]',
            { xPercent: 0, opacity: 1 },
            { xPercent: 140, opacity: 0, ease: 'power1.in', duration: 0.7 },
            0
          )
          .fromTo('.projects-video-play', { scale: 1 }, { scale: 1.38, ease: 'none', duration: 1 }, 0)
          .fromTo('.projects-reveal-image', { yPercent: -5 }, { yPercent: 5, ease: 'none', duration: 1 }, 0)
      })

      // 3. Desktop pinned sequences (992px+): Hero frame shrink & Flagship 3-layer clip-path wipe
      mm.add('(min-width: 992px) and (prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: '[data-hero-scroll]',
              start: 'top top',
              end: '+=75%',
              scrub: 0.7,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
            },
          })
          .to('[data-hero-scroll] .hero-content', { y: -100, opacity: 0, ease: 'none', duration: 0.65 }, 0)
          .fromTo(
            '[data-hero-scroll] [data-hero-frame="y"]',
            { scaleY: 0 },
            { scaleY: 1, ease: 'power2.inOut', duration: 1 },
            0.05
          )
          .fromTo(
            '[data-hero-scroll] [data-hero-frame="x"]',
            { scaleX: 0 },
            { scaleX: 1, ease: 'power2.inOut', duration: 1 },
            0.05
          )
          .to('[data-hero-scroll] .hero-background-image', { scale: 1.15, ease: 'none', duration: 1 }, 0.05)
          .to('[data-hero-scroll] .hero-wordmark-wrapper', { yPercent: -18, ease: 'power2.inOut', duration: 1 }, 0.05)

        gsap.set('[data-proj-stack]', { height: '100vh', minHeight: 640 })
        gsap.set('[data-proj-layer]', {
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          minHeight: 0,
        })
        gsap.set('[data-proj-layer]:not(:first-child) :is(.projects-featured-image, .projects-featured-figure-image)', {
          scale: 1.1,
        })
        gsap
          .timeline({
            scrollTrigger: {
              trigger: '[data-proj-stack]',
              start: 'top top',
              end: '+=215%',
              scrub: 0.6,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
            },
          })
          .fromTo(
            '[data-proj-layer]:nth-child(2)',
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', duration: 1 },
            0
          )
          .fromTo(
            '[data-proj-layer]:nth-child(2) :is(.projects-featured-image, .projects-featured-figure-image)',
            { yPercent: 5 },
            { yPercent: 0, ease: 'none', duration: 1 },
            0
          )
          .fromTo(
            '[data-proj-layer]:nth-child(3)',
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', duration: 1 },
            1.25
          )
          .fromTo(
            '[data-proj-layer]:nth-child(3) :is(.projects-featured-image, .projects-featured-figure-image)',
            { yPercent: 5 },
            { yPercent: 0, ease: 'none', duration: 1 },
            1.25
          )
          .to('[data-proj-layer]:nth-child(3)', { opacity: 1, duration: 0.35 }, 2.25)
      })

      // 4. Tablet & Mobile reveals (<=991px)
      mm.add('(max-width: 991px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-proj-layer]:nth-child(2) .projects-featured-figure',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.2,
            ease: 'power4.inOut',
            clearProps: 'clipPath',
            scrollTrigger: { trigger: '[data-proj-layer]:nth-child(2)', start: 'top 80%', once: true },
          }
        )
        gsap.fromTo(
          '[data-proj-layer]:nth-child(3) .projects-featured-figure',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.2,
            ease: 'power4.inOut',
            clearProps: 'clipPath',
            scrollTrigger: { trigger: '[data-proj-layer]:nth-child(3)', start: 'top 80%', once: true },
          }
        )
      })

      ScrollTrigger.sort()
      ScrollTrigger.refresh()
      document.fonts?.ready.then(() => {
        ScrollTrigger.refresh()
      })
    }, root)

    return () => {
      ctx.revert()
      if (tickerFn) gsap.ticker.remove(tickerFn)
      lenis?.destroy()
      document.documentElement.classList.remove('lenis')
    }
  }, [])

  return (
    <>
      <Preloader />
      <div ref={pageRef} lang={language} className="hm-home-v1">
        <main className="main-wrapper">
          <HeroSection data={content.hero} />
          <AboutSection data={content.about} />
          <ExperiencesSection data={content.experiences} />
          <ProjectsSection data={content.projects} onOpenLookbook={() => setLookbookOpen(true)} />
          <ApproachSection data={content.approach} />
          <GovernanceCareerSection data={content.governanceCareer} />
          <NewsSection data={content.news} />
          <FaqSection data={content.faq} />
          <InquirySection data={content.inquiry} />
        </main>
        <FooterV1Section data={content.footer} />
      </div>
      <LookbookDialog open={lookbookOpen} onClose={() => setLookbookOpen(false)} data={content.projects} />
    </>
  )
}
