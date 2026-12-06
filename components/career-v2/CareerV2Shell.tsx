'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Check,
  ChevronDown,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import type { HomeLanguage } from '@/lib/home-copy'
import { homeV1Data } from '@/lib/home-v1-data'
import {
  careerV2Data,
  type CareerDepartmentId,
  type CareerLocationId,
} from '@/lib/career-v2-data'
import { FooterV1Section } from '@/components/home-v1/FooterV1Section'
import { CareerApplyDialog, type CareerDialogState } from './CareerApplyDialog'
import '../home-v1/home-v1.css'
import './career-v2.css'

gsap.registerPlugin(ScrollTrigger)

interface CareerV2ShellProps {
  language: HomeLanguage
}

export function CareerV2Shell({ language }: CareerV2ShellProps) {
  const [department, setDepartment] = useState<CareerDepartmentId>('all')
  const [location, setLocation] = useState<CareerLocationId>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [openMenu, setOpenMenu] = useState<'dept' | 'loc' | null>(null)
  const [dialogState, setDialogState] = useState<CareerDialogState | null>(null)

  const pageRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const filterBarRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)

  const content = careerV2Data[language]
  const footerData = homeV1Data[language].footer
  const homeHref = language === 'id' ? '/?lang=id' : '/'

  const activeDepartment =
    content.vacancies.departments.find((d) => d.id === department) ??
    content.vacancies.departments[0]

  const activeLocation =
    content.vacancies.locations.find((l) => l.id === location) ??
    content.vacancies.locations[0]

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return content.vacancies.jobs.filter((job) => {
      const matchDept = department === 'all' || job.department === department
      const matchLoc = location === 'all' || job.location === location
      const matchQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.entity.toLowerCase().includes(q) ||
        job.departmentLabel.toLowerCase().includes(q) ||
        job.summary.toLowerCase().includes(q)
      return matchDept && matchLoc && matchQuery
    })
  }, [content.vacancies.jobs, department, location, searchQuery])

  // Close custom dropdowns on outside click / Escape
  useEffect(() => {
    if (!openMenu) return
    const onPointerDown = (event: MouseEvent) => {
      if (filterBarRef.current && !filterBarRef.current.contains(event.target as Node)) {
        setOpenMenu(null)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openMenu])

  // Pause Lenis while dialog is open
  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (dialogState) lenis.stop()
    else lenis.start()
  }, [dialogState])

  // Lenis smooth scroll & Hero entrance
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

      gsap.from('.car-culture-intro > *', {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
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

  function resetFilters() {
    setDepartment('all')
    setLocation('all')
    setSearchQuery('')
  }

  return (
    <>
      <div ref={pageRef} lang={language} className="hm-home-v1 hm-career-v2">
        <main className="main-wrapper">
          {/* 1. Unobstructed Team Hero Banner (MahaDasha-inspired) */}
          <section ref={heroRef} className="car-hero" aria-label={content.hero.breadcrumbCurrent}>
            <div className="car-hero-media">
              <img
                src={content.hero.bgImage}
                loading="eager"
                fetchPriority="high"
                width={1024}
                height={362}
                alt={content.hero.bgAlt}
                className="car-hero-bg"
              />
            </div>
          </section>

          {/* 2. Official Mission & Culture Statement */}
          <section className="car-culture" aria-label={content.culture.heading}>
            <div className="container-main">
              <div className="car-culture-wrap">
                <div className="car-culture-intro">
                  <nav aria-label="Breadcrumb" className="car-breadcrumb">
                    <Link href={homeHref}>{content.hero.breadcrumbHome}</Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">{content.hero.breadcrumbCurrent}</span>
                  </nav>
                  <h1 className="car-culture-heading">{content.culture.heading}</h1>
                  <p className="car-culture-mission">{content.culture.missionQuote}</p>
                  <p className="car-culture-closing">{content.culture.closingStatement}</p>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Minimalist Open Positions Directory */}
          <section id="positions" className="car-vacancies" aria-label={content.vacancies.heading}>
            <div className="container-main">
              <div className="car-vacancies-wrap">
                <h2 className="car-vacancies-heading">{content.vacancies.heading}</h2>

                {/* Filter Bar */}
                <div ref={filterBarRef} className="car-filter-bar">
                  {/* Department Dropdown */}
                  <div className="car-dropdown">
                    <button
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={openMenu === 'dept'}
                      className="car-dropdown-trigger"
                      onClick={() => setOpenMenu((m) => (m === 'dept' ? null : 'dept'))}
                    >
                      <span>{activeDepartment.label}</span>
                      <ChevronDown size={15} className="car-dropdown-chevron" aria-hidden="true" />
                    </button>

                    {openMenu === 'dept' && (
                      <div role="listbox" className="car-dropdown-menu">
                        {content.vacancies.departments.map((opt) => {
                          const isSelected = opt.id === department
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              className={`car-dropdown-option${isSelected ? ' is-active' : ''}`}
                              onClick={() => {
                                setDepartment(opt.id)
                                setOpenMenu(null)
                              }}
                            >
                              <span>{opt.label}</span>
                              {isSelected && <Check size={14} aria-hidden="true" />}
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>

                  {/* Location Dropdown */}
                  <div className="car-dropdown">
                    <button
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={openMenu === 'loc'}
                      className="car-dropdown-trigger"
                      onClick={() => setOpenMenu((m) => (m === 'loc' ? null : 'loc'))}
                    >
                      <span>{activeLocation.label}</span>
                      <ChevronDown size={15} className="car-dropdown-chevron" aria-hidden="true" />
                    </button>

                    {openMenu === 'loc' && (
                      <div role="listbox" className="car-dropdown-menu">
                        {content.vacancies.locations.map((opt) => {
                          const isSelected = opt.id === location
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              className={`car-dropdown-option${isSelected ? ' is-active' : ''}`}
                              onClick={() => {
                                setLocation(opt.id)
                                setOpenMenu(null)
                              }}
                            >
                              <span>{opt.label}</span>
                              {isSelected && <Check size={14} aria-hidden="true" />}
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>

                  {/* Live Search Input */}
                  <div className="car-search-box">
                    <Search size={15} className="car-search-icon" aria-hidden="true" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={content.vacancies.searchPlaceholder}
                      aria-label={content.vacancies.searchAriaLabel}
                      className="car-search-input"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        className="car-search-clear"
                        aria-label={content.vacancies.resetFiltersLabel}
                        onClick={() => setSearchQuery('')}
                      >
                        <X size={14} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Hairline Vacancy Rows */}
                {filteredJobs.length > 0 ? (
                  <div className="car-job-list">
                    {filteredJobs.map((job) => (
                      <button
                        key={job.id}
                        type="button"
                        className="car-job-row"
                        onClick={() => setDialogState({ mode: 'job', job })}
                      >
                        <div className="car-job-main">
                          <h3 className="car-job-title">{job.title}</h3>
                          <div className="car-job-meta">
                            <span className="car-job-loc">{job.locationLabel}</span>
                            <span className="car-job-dot" aria-hidden="true" />
                            <span>{job.entity}</span>
                            <span className="car-job-dot" aria-hidden="true" />
                            <span>{job.departmentLabel}</span>
                            <span className="car-job-dot" aria-hidden="true" />
                            <span>{job.employmentType}</span>
                          </div>
                          <p className="car-job-summary">{job.summary}</p>
                        </div>

                        <span className="car-job-cta">
                          <span>{content.vacancies.applyCtaLabel}</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="car-empty">
                    <h3 className="car-empty-title">{content.vacancies.emptyTitle}</h3>
                    <p className="car-empty-sub">{content.vacancies.emptySubtitle}</p>
                    <button type="button" className="car-reset-btn" onClick={resetFilters}>
                      {content.vacancies.resetFiltersLabel}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* 4. General Talent Pool & Zero-Fee Recruitment Notice */}
          <section className="car-talent" aria-label={content.talentPool.heading}>
            <div className="container-main">
              <div className="car-talent-wrap">
                <div className="car-talent-top">
                  <div className="car-talent-copy">
                    <h2 className="car-talent-heading">{content.talentPool.heading}</h2>
                    <p className="car-talent-body">{content.talentPool.body}</p>
                  </div>
                  <button
                    type="button"
                    className="car-talent-btn"
                    onClick={() => setDialogState({ mode: 'general', job: null })}
                  >
                    <span>{content.talentPool.ctaLabel}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>

                <div className="car-disclaimer">
                  <ShieldCheck size={16} className="car-disclaimer-icon" aria-hidden="true" />
                  <span>{content.talentPool.disclaimer}</span>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* 5. Unified Clean Light Corporate Footer */}
        <FooterV1Section data={footerData} />
      </div>

      <CareerApplyDialog
        state={dialogState}
        allJobs={content.vacancies.jobs}
        generalRoleValue={content.talentPool.generalRoleValue}
        labels={content.dialog}
        onClose={() => setDialogState(null)}
      />
    </>
  )
}
