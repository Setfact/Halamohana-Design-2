'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Check, ChevronDown } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import type { HomeLanguage } from '@/lib/home-copy'
import { homeV1Data } from '@/lib/home-v1-data'
import {
  newsV2Data,
  type NewsArticleItem,
  type NewsCategoryId,
  type NewsSortId,
} from '@/lib/news-v2-data'
import { initialNews, useCMSState } from '@/lib/cms-store'
import type { NewsItem } from '@/lib/cms-types'
import { FooterV1Section } from '@/components/home-v1/FooterV1Section'
import '../home-v1/home-v1.css'
import './news-v2.css'

gsap.registerPlugin(ScrollTrigger)

interface NewsV2ShellProps {
  language: HomeLanguage
  initialCategory: NewsCategoryId
  initialSort: NewsSortId
}

export function NewsV2Shell({
  language,
  initialCategory,
  initialSort,
}: NewsV2ShellProps) {
  const [activeCategory, setActiveCategory] = useState<NewsCategoryId>(initialCategory)
  const [activeSort, setActiveSort] = useState<NewsSortId>(initialSort)
  const [sortMenuOpen, setSortMenuOpen] = useState(false)

  const pageRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const sortWrapRef = useRef<HTMLDivElement>(null)

  const content = newsV2Data[language]
  const footerData = homeV1Data[language].footer
  const homeHref = language === 'id' ? '/?lang=id' : '/'
  const articleHref = (slug: string) =>
    language === 'id' ? `/news/${slug}?lang=id` : `/news/${slug}`

  const [cmsNews, , newsHydrated] = useCMSState<NewsItem[]>('news', initialNews)

  const liveArticles: NewsArticleItem[] = useMemo(() => {
    if (!newsHydrated) return content.articles

    const categoryLabelMap: Record<Exclude<NewsCategoryId, 'all'>, string> =
      language === 'id'
        ? {
            corporate: 'Korporasi',
            pekanbaruxchange: 'PekanbaruXchange',
            'fox-hotel': 'FOX Hotel',
          }
        : {
            corporate: 'Corporate',
            pekanbaruxchange: 'PekanbaruXchange',
            'fox-hotel': 'FOX Hotel',
          }

    const staticBySlug = new Map(content.articles.map((a) => [a.slug, a]))
    const initialBySlug = new Map(initialNews.map((n) => [n.url, n]))

    const mapped: NewsArticleItem[] = []
    for (const item of cmsNews) {
      if (!item.visibility) continue
      const staticMatch = staticBySlug.get(item.url)
      const initialMatch = initialBySlug.get(item.url)
      const isUnmodifiedDefault =
        staticMatch &&
        initialMatch &&
        item.title === initialMatch.title &&
        item.excerpt === initialMatch.excerpt &&
        item.thumbnail === initialMatch.thumbnail &&
        item.date === initialMatch.date

      if (isUnmodifiedDefault && staticMatch) {
        mapped.push(staticMatch)
        continue
      }

      const cat: Exclude<NewsCategoryId, 'all'> =
        item.category === 'pekanbaruxchange' || item.category === 'fox-hotel'
          ? item.category
          : 'corporate'

      const plainBody = item.description
        .replace(/<[^>]+>/g, '\n')
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)

      const formatDate = (iso: string, short = false) => {
        const parsed = Date.parse(iso)
        if (Number.isNaN(parsed)) return iso
        return new Date(parsed).toLocaleDateString(language === 'id' ? 'id-ID' : 'en-US', {
          day: 'numeric',
          month: short ? 'short' : 'long',
          year: 'numeric',
        })
      }

      mapped.push({
        slug: item.url,
        category: cat,
        categoryLabel: categoryLabelMap[cat],
        isoDate: item.date,
        dateDisplay: formatDate(item.date, false),
        dateShort: formatDate(item.date, true),
        location: item.location || 'Pekanbaru',
        readTime: language === 'id' ? '3 menit baca' : '3 min read',
        title: item.title,
        excerpt: item.excerpt,
        image: item.thumbnail,
        imageAlt: item.title,
        imageWidth: 1400,
        imageHeight: 900,
        paragraphs: plainBody.length > 0 ? plainBody : [item.excerpt],
        wbsCallout: staticMatch?.wbsCallout,
        quoteBlock: staticMatch?.quoteBlock,
        closingNote: staticMatch?.closingNote,
        relatedPropertyLink: staticMatch?.relatedPropertyLink,
      })
    }
    return mapped
  }, [cmsNews, content.articles, language, newsHydrated])

  useEffect(() => {
    setActiveCategory(initialCategory)
    setActiveSort(initialSort)
  }, [initialCategory, initialSort])

  const categoryCounts = useMemo(() => {
    const counts: Record<NewsCategoryId, number> = {
      all: liveArticles.length,
      corporate: 0,
      pekanbaruxchange: 0,
      'fox-hotel': 0,
    }
    for (const article of liveArticles) {
      counts[article.category] += 1
    }
    return counts
  }, [liveArticles])

  const sortedArticles = useMemo(() => {
    const subset =
      activeCategory === 'all'
        ? [...liveArticles]
        : liveArticles.filter((article) => article.category === activeCategory)

    if (activeSort === 'oldest') {
      subset.sort((a, b) => a.isoDate.localeCompare(b.isoDate))
    } else if (activeSort === 'az') {
      subset.sort((a, b) => a.title.localeCompare(b.title))
    } else {
      subset.sort((a, b) => b.isoDate.localeCompare(a.isoDate))
    }
    return subset
  }, [activeCategory, activeSort, liveArticles])

  const [featuredArticle, ...listArticles] = sortedArticles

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

  function syncUrl(nextCategory: NewsCategoryId, nextSort: NewsSortId) {
    if (typeof window === 'undefined') return
    const url = new URL(window.location.href)
    if (nextCategory === 'all') url.searchParams.delete('category')
    else url.searchParams.set('category', nextCategory)

    if (nextSort === 'latest') url.searchParams.delete('sort')
    else url.searchParams.set('sort', nextSort)

    window.history.replaceState(null, '', url.pathname + url.search + url.hash)
  }

  function handleCategoryChange(next: NewsCategoryId) {
    if (next === activeCategory) return
    setActiveCategory(next)
    syncUrl(next, activeSort)
  }

  function handleSortChange(next: NewsSortId) {
    setSortMenuOpen(false)
    if (next === activeSort) return
    setActiveSort(next)
    syncUrl(activeCategory, next)
  }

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

      gsap.from('.news-hero-copy > *', {
        y: 18,
        opacity: 0,
        duration: 0.62,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      gsap.fromTo(
        '.news-hero-bg',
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
      document.documentElement.classList.remove('lenis')
    }
  }, [language])

  useEffect(() => {
    const container = contentRef.current
    if (!container) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const targets = container.querySelectorAll<HTMLElement>('[data-news-animate]')
    if (!targets.length) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.36,
          stagger: 0.04,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      )
    }, container)

    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [activeCategory, activeSort, language])

  return (
    <div ref={pageRef} lang={language} className="hm-home-v1 hm-news-v2">
      <main className="main-wrapper">
        {/* 1. Compact Serene Hero Banner */}
        <section ref={heroRef} className="news-hero" aria-label={content.hero.breadcrumbCurrent}>
          <div className="news-hero-media">
            <img
              src={content.hero.bgImage}
              loading="eager"
              fetchPriority="high"
              width={1400}
              height={933}
              alt={content.hero.bgAlt}
              className="news-hero-bg"
            />
            <div className="news-hero-scrim" aria-hidden="true" />
          </div>

          <div className="container-main">
            <div className="news-hero-inner">
              <div className="news-hero-copy">
                <nav aria-label="Breadcrumb" className="news-breadcrumb">
                  <Link href={homeHref}>{content.hero.breadcrumbHome}</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">{content.hero.breadcrumbCurrent}</span>
                </nav>
                <h1 className="news-hero-title">{content.hero.title}</h1>
                <p className="news-hero-subtitle">{content.hero.subtitle}</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Minimalist 2-Column Newsroom Workspace */}
        <section className="news-stage">
          <div className="container-main">
            <div className="news-workspace">
              {/* Left Sticky Category Sidebar */}
              <aside className="news-sidebar">
                <div
                  className="news-sidebar-nav"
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
                        aria-controls="news-panel"
                        id={`news-tab-${cat.id}`}
                        className={`news-side-btn${isActive ? ' is-active' : ''}`}
                        onClick={() => handleCategoryChange(cat.id)}
                      >
                        <span>{cat.label}</span>
                        <span className="news-side-count">{categoryCounts[cat.id]}</span>
                      </button>
                    )
                  })}
                </div>
                <p className="news-archive-note">{content.controls.archiveNote}</p>
              </aside>

              {/* Right Main Newsroom Column */}
              <div
                id="news-panel"
                ref={contentRef}
                role="tabpanel"
                aria-labelledby={`news-tab-${activeCategory}`}
                className="news-content"
              >
                {/* Header Bar: Tracked Category Heading + Custom Sort By */}
                <div className="news-content-head">
                  <h2 className="news-section-heading">{activeCategoryConfig.heading}</h2>

                  <div className="news-sort-wrap" ref={sortWrapRef}>
                    <span id="news-sort-label" className="news-sort-label">
                      {content.controls.sortLabel}
                    </span>
                    <div className="news-sort-box">
                      <button
                        type="button"
                        id="news-sort-trigger"
                        aria-labelledby="news-sort-label news-sort-trigger"
                        aria-haspopup="listbox"
                        aria-expanded={sortMenuOpen}
                        aria-controls="news-sort-menu"
                        className="news-sort-trigger"
                        onClick={() => setSortMenuOpen((open) => !open)}
                      >
                        <span>{activeSortOption.label}</span>
                        <ChevronDown size={15} className="news-sort-chevron" aria-hidden="true" />
                      </button>

                      {sortMenuOpen && (
                        <div
                          id="news-sort-menu"
                          role="listbox"
                          aria-label={content.controls.sortAriaLabel}
                          className="news-sort-menu"
                        >
                          {content.controls.sortOptions.map((opt) => {
                            const isSelected = opt.id === activeSort
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                className={`news-sort-option${isSelected ? ' is-active' : ''}`}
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

                {/* Featured Lead Release */}
                {featuredArticle && (
                  <Link
                    href={articleHref(featuredArticle.slug)}
                    className="news-featured"
                    data-news-animate
                  >
                    <div className="news-featured-media">
                      <img
                        src={featuredArticle.image}
                        alt={featuredArticle.imageAlt}
                        width={featuredArticle.imageWidth}
                        height={featuredArticle.imageHeight}
                        loading="eager"
                        className="news-featured-img"
                      />
                    </div>

                    <div className="news-featured-body">
                      <div className="news-meta-line">
                        <span className="news-meta-cat">{featuredArticle.categoryLabel}</span>
                        <span className="news-meta-dot" aria-hidden="true" />
                        <time dateTime={featuredArticle.isoDate}>
                          {featuredArticle.dateDisplay}
                        </time>
                      </div>
                      <h3 className="news-featured-title">{featuredArticle.title}</h3>
                      <p className="news-featured-excerpt">{featuredArticle.excerpt}</p>
                      <span className="news-read-link">
                        <span>{content.controls.readMoreLabel}</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                )}

                {/* Minimalist Horizontal Press-Release List */}
                {listArticles.length > 0 && (
                  <div className="news-list">
                    {listArticles.map((article) => (
                      <Link
                        key={article.slug}
                        href={articleHref(article.slug)}
                        className="news-row"
                        data-news-animate
                      >
                        <div className="news-row-media">
                          <img
                            src={article.image}
                            alt={article.imageAlt}
                            width={article.imageWidth}
                            height={article.imageHeight}
                            loading="lazy"
                            className="news-row-img"
                          />
                        </div>

                        <div className="news-row-body">
                          <div className="news-meta-line">
                            <span className="news-meta-cat">{article.categoryLabel}</span>
                            <span className="news-meta-dot" aria-hidden="true" />
                            <time dateTime={article.isoDate}>{article.dateShort}</time>
                          </div>
                          <h3 className="news-row-title">{article.title}</h3>
                          <p className="news-row-excerpt">{article.excerpt}</p>
                          <span className="news-read-link">
                            <span>{content.controls.readMoreLabel}</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Unified Clean Light Corporate Footer */}
      <FooterV1Section data={footerData} />
    </div>
  )
}
