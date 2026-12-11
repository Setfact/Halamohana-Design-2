'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import type { HomeLanguage } from '@/lib/home-copy'
import { homeV1Data } from '@/lib/home-v1-data'
import {
  galleryV2Data,
  type GalleryCategoryId,
  type GalleryPhotoItem,
  type GallerySortId,
} from '@/lib/gallery-v2-data'
import { initialGallery, useCMSState } from '@/lib/cms-store'
import type { GalleryItem } from '@/lib/cms-types'
import { FooterV1Section } from '@/components/home-v1/FooterV1Section'
import { GalleryLightbox, type GalleryLightboxSlide } from './GalleryLightbox'
import '../home-v1/home-v1.css'
import './gallery-v2.css'

gsap.registerPlugin(ScrollTrigger)

/** Page 1 shows 1 featured card + 6 grid cards (2 clean rows of 3); subsequent pages show 6 cards (2 rows of 3). */
const PAGE_ONE_SIZE = 7
const NEXT_PAGE_SIZE = 6

interface GalleryV2ShellProps {
  language: HomeLanguage
  initialCategory: GalleryCategoryId
  initialSort: GallerySortId
  initialPage: number
}

export function GalleryV2Shell({
  language,
  initialCategory,
  initialSort,
  initialPage,
}: GalleryV2ShellProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>(initialCategory)
  const [activeSort, setActiveSort] = useState<GallerySortId>(initialSort)
  const [sortMenuOpen, setSortMenuOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState<number>(initialPage)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const pageRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const sortWrapRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)

  const content = galleryV2Data[language]
  const footerData = homeV1Data[language].footer
  const homeHref = language === 'id' ? '/?lang=id' : '/'

  const [cmsGallery, , galleryHydrated] = useCMSState<GalleryItem[]>('gallery', initialGallery)

  const liveItems: GalleryPhotoItem[] = useMemo(() => {
    if (!galleryHydrated) return content.items

    const initialIds = new Set(initialGallery.map((g) => g.id))
    const customCmsPhotos: GalleryPhotoItem[] = cmsGallery
      .filter((item) => item.visibility && !initialIds.has(item.id))
      .map((item, idx) => {
        const cat: 'fox-hotel' | 'pekanbaruxchange' | 'events' =
          item.category === 'pekanbaruxchange' || item.category === 'events'
            ? item.category
            : 'fox-hotel'
        const unitName =
          cat === 'fox-hotel'
            ? 'FOX HARRIS Hotel Pekanbaru'
            : cat === 'pekanbaruxchange'
            ? 'PekanbaruXchange'
            : 'PT Halla Mohana'
        return {
          id: item.id,
          src: item.image,
          width: 1400,
          height: 900,
          title: item.title,
          alt: item.title,
          description: `${item.title} — ${item.fullName}`,
          metaLine: `${unitName} · ${item.createTime}`,
          location: 'Jl. Riau No. 147, Pekanbaru',
          year: item.createTime.slice(0, 4),
          sortOrder: 1000 + cmsGallery.length - idx,
          categories: [cat],
        }
      })

    return [...customCmsPhotos, ...content.items]
  }, [cmsGallery, content.items, galleryHydrated])

  useEffect(() => {
    setActiveCategory(initialCategory)
    setActiveSort(initialSort)
    setCurrentPage(initialPage)
    setLightboxIndex(null)
  }, [initialCategory, initialSort, initialPage])

  const categoryCounts = useMemo(() => {
    const counts: Record<GalleryCategoryId, number> = {
      all: liveItems.length,
      'fox-hotel': 0,
      pekanbaruxchange: 0,
      events: 0,
      milestones: content.milestones.length,
    }
    for (const item of liveItems) {
      if (item.categories.includes('fox-hotel')) counts['fox-hotel'] += 1
      if (item.categories.includes('pekanbaruxchange')) counts.pekanbaruxchange += 1
      if (item.categories.includes('events')) counts.events += 1
    }
    return counts
  }, [liveItems, content.milestones.length])

  const sortedPhotos = useMemo(() => {
    if (activeCategory === 'milestones') return []
    const subset =
      activeCategory === 'all'
        ? [...liveItems]
        : liveItems.filter((item) => item.categories.includes(activeCategory))

    if (activeSort === 'oldest') {
      subset.sort((a, b) => a.sortOrder - b.sortOrder)
    } else if (activeSort === 'az') {
      subset.sort((a, b) => a.title.localeCompare(b.title))
    } else {
      subset.sort((a, b) => b.sortOrder - a.sortOrder)
    }
    return subset
  }, [activeCategory, activeSort, liveItems])

  const sortedMilestones = useMemo(() => {
    const list = [...content.milestones]
    if (activeSort === 'oldest') {
      list.sort((a, b) => a.sortOrder - b.sortOrder)
    } else if (activeSort === 'az') {
      list.sort((a, b) => a.title.localeCompare(b.title))
    } else {
      list.sort((a, b) => b.sortOrder - a.sortOrder)
    }
    return list
  }, [activeSort, content.milestones])

  // Compute pagination cleanly for standard photo categories
  const totalPages = useMemo(() => {
    if (activeCategory === 'milestones') return 1
    const count = sortedPhotos.length
    if (count <= PAGE_ONE_SIZE) return 1
    return 1 + Math.ceil((count - PAGE_ONE_SIZE) / NEXT_PAGE_SIZE)
  }, [activeCategory, sortedPhotos.length])

  const safePage = Math.min(Math.max(1, currentPage), totalPages)

  const pageSlice = useMemo(() => {
    if (activeCategory === 'milestones' || sortedPhotos.length === 0) {
      return { featured: null, gridItems: [] as { item: (typeof sortedPhotos)[number]; globalIdx: number }[] }
    }

    if (safePage === 1) {
      const [first, ...rest] = sortedPhotos.slice(0, PAGE_ONE_SIZE)
      return {
        featured: first ? { item: first, globalIdx: 0 } : null,
        gridItems: rest.map((item, offset) => ({ item, globalIdx: offset + 1 })),
      }
    }

    const start = PAGE_ONE_SIZE + (safePage - 2) * NEXT_PAGE_SIZE
    const end = start + NEXT_PAGE_SIZE
    return {
      featured: null,
      gridItems: sortedPhotos.slice(start, end).map((item, offset) => ({
        item,
        globalIdx: start + offset,
      })),
    }
  }, [activeCategory, safePage, sortedPhotos])

  const lightboxSlides: GalleryLightboxSlide[] = useMemo(() => {
    if (activeCategory === 'milestones') {
      return sortedMilestones.map((m) => ({
        id: m.id,
        src: m.src,
        width: m.width,
        height: m.height,
        title: m.title,
        alt: m.alt,
        description: m.summary,
        meta: `${m.year} · ${m.location}`,
      }))
    }

    return sortedPhotos.map((item) => ({
      id: item.id,
      src: item.src,
      width: item.width,
      height: item.height,
      title: item.title,
      alt: item.alt,
      description: item.description,
      meta: item.metaLine,
    }))
  }, [activeCategory, sortedMilestones, sortedPhotos])

  const activeCategoryConfig =
    content.controls.categories.find((c) => c.id === activeCategory) ??
    content.controls.categories[0]

  const activeSortOption =
    content.controls.sortOptions.find((opt) => opt.id === activeSort) ??
    content.controls.sortOptions[0]

  useEffect(() => {
    if (!sortMenuOpen) return
    const onPointerDown = (event: MouseEvent) => {
      if (sortWrapRef.current && !sortWrapRef.current.contains(event.target as Node)) {
        setSortMenuOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSortMenuOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [sortMenuOpen])

  function syncUrl(nextCategory: GalleryCategoryId, nextSort: GallerySortId, nextPage: number) {
    if (typeof window === 'undefined') return
    const url = new URL(window.location.href)
    if (nextCategory === 'all') url.searchParams.delete('category')
    else url.searchParams.set('category', nextCategory)

    if (nextSort === 'latest') url.searchParams.delete('sort')
    else url.searchParams.set('sort', nextSort)

    if (nextPage <= 1) url.searchParams.delete('page')
    else url.searchParams.set('page', String(nextPage))

    window.history.replaceState(null, '', url.pathname + url.search + url.hash)
  }

  function handleCategoryChange(next: GalleryCategoryId) {
    if (next === activeCategory) return
    setLightboxIndex(null)
    setActiveCategory(next)
    setCurrentPage(1)
    syncUrl(next, activeSort, 1)
  }

  function handleSortChange(next: GallerySortId) {
    setSortMenuOpen(false)
    if (next === activeSort) return
    setLightboxIndex(null)
    setActiveSort(next)
    setCurrentPage(1)
    syncUrl(activeCategory, next, 1)
  }

  function handlePageChange(nextPage: number) {
    if (nextPage < 1 || nextPage > totalPages || nextPage === safePage) return
    setLightboxIndex(null)
    setCurrentPage(nextPage)
    syncUrl(activeCategory, activeSort, nextPage)

    const stage = stageRef.current
    if (stage) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(stage, { offset: -66, duration: 0.7 })
      } else {
        stage.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  // Pause Lenis while Lightbox dialog is open
  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (lightboxIndex !== null) lenis.stop()
    else lenis.start()
  }, [lightboxIndex])

  // Smooth scroll & Hero entrance / parallax choreography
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

      gsap.from('.gal-hero-copy > *', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      gsap.fromTo(
        '.gal-hero-bg',
        { yPercent: -4 },
        {
          yPercent: 6,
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

  // Clean subtle entrance when switching category, sort, or page
  useEffect(() => {
    const container = contentRef.current
    if (!container) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const targets = container.querySelectorAll<HTMLElement>('[data-gal-animate]')
    if (!targets.length) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.34,
          stagger: 0.024,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      )
    }, container)

    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [activeCategory, activeSort, safePage, language])

  return (
    <>
      <div ref={pageRef} lang={language} className="hm-home-v1 hm-gallery-v2">
        <main className="main-wrapper">
          {/* 1. Compact Serene Hero Banner */}
          <section ref={heroRef} className="gal-hero" aria-label={content.hero.breadcrumbCurrent}>
            <div className="gal-hero-media">
              <img
                src={content.hero.bgImage}
                loading="eager"
                fetchPriority="high"
                width={1920}
                height={1200}
                alt={content.hero.bgAlt}
                className="gal-hero-bg"
              />
              <div className="gal-hero-scrim" aria-hidden="true" />
            </div>

            <div className="container-main">
              <div className="gal-hero-inner">
                <div className="gal-hero-copy">
                  <nav aria-label="Breadcrumb" className="gal-breadcrumb">
                    <Link href={homeHref}>{content.hero.breadcrumbHome}</Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">{content.hero.breadcrumbCurrent}</span>
                  </nav>
                  <h1 className="gal-hero-title">{content.hero.title}</h1>
                  <p className="gal-hero-subtitle">{content.hero.subtitle}</p>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Minimalist 2-Column Workspace (Left Sidebar + Right Gallery Column) */}
          <section ref={stageRef} className="gal-stage">
            <div className="container-main">
              <div className="gal-workspace">
                {/* Left Sticky Category Sidebar */}
                <aside className="gal-sidebar">
                  <div
                    className="gal-sidebar-nav"
                    role="tablist"
                    aria-label={content.controls.sidebarAriaLabel}
                  >
                    {content.controls.categories.map((cat) => {
                      const isActive = activeCategory === cat.id
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-controls="gallery-panel"
                          id={`gal-tab-${cat.id}`}
                          className={`gal-side-btn${isActive ? ' is-active' : ''}`}
                          onClick={() => handleCategoryChange(cat.id)}
                        >
                          <span>{cat.label}</span>
                          <span className="gal-side-count">{categoryCounts[cat.id]}</span>
                        </button>
                      )
                    })}
                  </div>
                </aside>

                {/* Right Main Gallery Column */}
                <div
                  id="gallery-panel"
                  ref={contentRef}
                  role="tabpanel"
                  aria-labelledby={`gal-tab-${activeCategory}`}
                  className="gal-content"
                >
                  {/* Top Bar: Tracked Category Heading + Minimalist Sort By */}
                  <div className="gal-content-head">
                    <h2 className="gal-section-heading">{activeCategoryConfig.heading}</h2>

                    <div className="gal-sort-wrap" ref={sortWrapRef}>
                      <span id="gallery-sort-label" className="gal-sort-label">
                        {content.controls.sortLabel}
                      </span>
                      <div className="gal-sort-select-box">
                        <button
                          type="button"
                          id="gallery-sort-select"
                          aria-labelledby="gallery-sort-label gallery-sort-select"
                          aria-haspopup="listbox"
                          aria-expanded={sortMenuOpen}
                          aria-controls="gallery-sort-menu"
                          className="gal-sort-trigger"
                          onClick={() => setSortMenuOpen((open) => !open)}
                        >
                          <span>{activeSortOption.label}</span>
                          <ChevronDown size={15} className="gal-sort-chevron" aria-hidden="true" />
                        </button>

                        {sortMenuOpen && (
                          <div
                            id="gallery-sort-menu"
                            role="listbox"
                            aria-label={content.controls.sortAriaLabel}
                            className="gal-sort-menu"
                          >
                            {content.controls.sortOptions.map((opt) => {
                              const isSelected = opt.id === activeSort
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  className={`gal-sort-option${isSelected ? ' is-active' : ''}`}
                                  onClick={() => handleSortChange(opt.id)}
                                >
                                  <span>{opt.label}</span>
                                  {isSelected && <Check size={14} aria-hidden="true" />}
                                </button>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {activeCategory === 'milestones' ? (
                    <>
                      <p className="gal-milestones-intro" data-gal-animate>
                        {content.controls.milestonesIntro}
                      </p>
                      <div className="gal-milestones-list">
                        {sortedMilestones.map((milestone, idx) => (
                          <article
                            key={milestone.id}
                            className="gal-milestone-row"
                            data-gal-animate
                          >
                            <div className="gal-milestone-copy">
                              <div className="gal-milestone-year-line">
                                <span className="gal-milestone-year">{milestone.year}</span>
                                <span className="gal-milestone-period">{milestone.periodLabel}</span>
                              </div>
                              <h3 className="gal-milestone-heading">{milestone.title}</h3>
                              <p className="gal-milestone-summary">{milestone.summary}</p>
                              <div className="gal-milestone-foot">
                                <span className="gal-milestone-loc">
                                  <MapPin size={13} aria-hidden="true" />
                                  {milestone.location}
                                </span>
                                <button
                                  type="button"
                                  className="gal-milestone-trigger"
                                  onClick={() => setLightboxIndex(idx)}
                                >
                                  <span>{content.controls.viewPhotoLabel}</span>
                                  <ArrowUpRight size={13} aria-hidden="true" />
                                </button>
                              </div>
                            </div>

                            <button
                              type="button"
                              className="gal-milestone-media"
                              aria-label={`${content.controls.viewPhotoLabel}: ${milestone.title}`}
                              onClick={() => setLightboxIndex(idx)}
                            >
                              <img
                                src={milestone.src}
                                alt={milestone.alt}
                                width={milestone.width}
                                height={milestone.height}
                                loading={idx < 2 ? 'eager' : 'lazy'}
                                className="gal-milestone-img"
                              />
                            </button>
                          </article>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Featured Full-Column Card on Page 1 */}
                      {pageSlice.featured && (
                        <button
                          type="button"
                          className="gal-featured"
                          data-gal-animate
                          aria-label={`${content.controls.viewPhotoLabel}: ${pageSlice.featured.item.title}`}
                          onClick={() => setLightboxIndex(pageSlice.featured!.globalIdx)}
                        >
                          <img
                            src={pageSlice.featured.item.src}
                            alt={pageSlice.featured.item.alt}
                            width={pageSlice.featured.item.width}
                            height={pageSlice.featured.item.height}
                            loading="eager"
                            className="gal-featured-img"
                          />
                          <div className="gal-featured-scrim" aria-hidden="true" />
                          <div className="gal-featured-caption">
                            <span className="gal-featured-meta">
                              {pageSlice.featured.item.metaLine}
                            </span>
                            <h3 className="gal-featured-title">
                              {pageSlice.featured.item.title}
                            </h3>
                          </div>
                        </button>
                      )}

                      {/* Minimalist 3-Column Flat Grid */}
                      {pageSlice.gridItems.length > 0 && (
                        <div className="gal-grid">
                          {pageSlice.gridItems.map(({ item, globalIdx }) => (
                            <button
                              key={item.id}
                              type="button"
                              className="gal-card"
                              data-gal-animate
                              aria-label={`${content.controls.viewPhotoLabel}: ${item.title}`}
                              onClick={() => setLightboxIndex(globalIdx)}
                            >
                              <div className="gal-thumb">
                                <img
                                  src={item.src}
                                  alt={item.alt}
                                  width={item.width}
                                  height={item.height}
                                  loading={globalIdx < 4 ? 'eager' : 'lazy'}
                                  className="gal-thumb-img"
                                />
                              </div>
                              <div className="gal-card-body">
                                <span className="gal-card-meta">{item.metaLine}</span>
                                <h3 className="gal-card-title">{item.title}</h3>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Numbered Pagination (< 1 2 >) */}
                      {totalPages > 1 && (
                        <nav
                          aria-label={content.controls.paginationAriaLabel}
                          className="gal-pagination"
                        >
                          <button
                            type="button"
                            className="gal-page-arrow"
                            aria-label={content.controls.prevPageLabel}
                            disabled={safePage <= 1}
                            onClick={() => handlePageChange(safePage - 1)}
                          >
                            <ChevronLeft size={18} aria-hidden="true" />
                          </button>

                          <div className="gal-page-numbers">
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                              <button
                                key={pageNum}
                                type="button"
                                aria-current={pageNum === safePage ? 'page' : undefined}
                                className={`gal-page-num${pageNum === safePage ? ' is-active' : ''}`}
                                onClick={() => handlePageChange(pageNum)}
                              >
                                {pageNum}
                              </button>
                            ))}
                          </div>

                          <button
                            type="button"
                            className="gal-page-arrow"
                            aria-label={content.controls.nextPageLabel}
                            disabled={safePage >= totalPages}
                            onClick={() => handlePageChange(safePage + 1)}
                          >
                            <ChevronRight size={18} aria-hidden="true" />
                          </button>
                        </nav>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Unified Clean Light Corporate Footer */}
        <FooterV1Section data={footerData} />
      </div>

      <GalleryLightbox
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        labels={content.lightbox}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </>
  )
}
