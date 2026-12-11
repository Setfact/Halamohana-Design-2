'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  MessageCircle,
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
  buildCareerWhatsAppUrl,
  CAREER_HRD_WHATSAPP,
  careerV2Data,
  type CareerDepartmentId,
  type CareerJobItem,
  type CareerTargetUnitId,
  type CareerUnitId,
} from '@/lib/career-v2-data'
import {
  initialCareers,
  initialGeneralConfig,
  useCMSState,
} from '@/lib/cms-store'
import type { CareerItem, GeneralConfig } from '@/lib/cms-types'
import { FooterV1Section } from '@/components/home-v1/FooterV1Section'
import { CareerApplyDialog, type CareerDialogState } from './CareerApplyDialog'
import '../home-v1/home-v1.css'
import './career-v2.css'

gsap.registerPlugin(ScrollTrigger)

interface CareerV2ShellProps {
  language: HomeLanguage
}

export function CareerV2Shell({ language }: CareerV2ShellProps) {
  const [unit, setUnit] = useState<CareerUnitId>('all')
  const [department, setDepartment] = useState<CareerDepartmentId>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [openMenu, setOpenMenu] = useState<'unit' | 'dept' | null>(null)
  const [dialogState, setDialogState] = useState<CareerDialogState | null>(null)

  const pageRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const filterBarRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)

  const content = careerV2Data[language]
  const footerData = homeV1Data[language].footer
  const homeHref = language === 'id' ? '/?lang=id' : '/'

  const [cmsCareers, , careersHydrated] = useCMSState<CareerItem[]>('careers', initialCareers)
  const [cmsConfig, , configHydrated] = useCMSState<GeneralConfig>(
    'general_config',
    initialGeneralConfig
  )

  const liveHrdNumbers: Record<CareerTargetUnitId, { number: string; display: string }> = {
    'fox-hotel': {
      number:
        configHydrated && cmsConfig.whatsappContacts?.foxHotel
          ? cmsConfig.whatsappContacts.foxHotel
          : CAREER_HRD_WHATSAPP['fox-hotel'].number,
      display:
        configHydrated && cmsConfig.whatsappContacts?.foxHotelDisplay
          ? cmsConfig.whatsappContacts.foxHotelDisplay
          : CAREER_HRD_WHATSAPP['fox-hotel'].display,
    },
    pekanbaruxchange: {
      number:
        configHydrated && cmsConfig.whatsappContacts?.pekanbaruXchange
          ? cmsConfig.whatsappContacts.pekanbaruXchange
          : CAREER_HRD_WHATSAPP.pekanbaruxchange.number,
      display:
        configHydrated && cmsConfig.whatsappContacts?.pekanbaruXchangeDisplay
          ? cmsConfig.whatsappContacts.pekanbaruXchangeDisplay
          : CAREER_HRD_WHATSAPP.pekanbaruxchange.display,
    },
  }

  const liveJobs: CareerJobItem[] = useMemo(() => {
    const deptLabelMap: Record<string, string> =
      language === 'id'
        ? {
            operations: 'Operasional',
            marketing: 'Komersial & Pemasaran',
            culinary: 'Kuliner & F&B',
          }
        : {
            operations: 'Operations',
            marketing: 'Commercial & Marketing',
            culinary: 'Culinary & F&B',
          }

    if (!careersHydrated) {
      return content.vacancies.jobs
    }

    const staticById = new Map(content.vacancies.jobs.map((j) => [j.id, j]))

    return cmsCareers
      .filter((item) => item.visibility)
      .map((item) => {
        const unitKey: CareerTargetUnitId =
          item.unit === 'pekanbaruxchange' ? 'pekanbaruxchange' : 'fox-hotel'
        const staticMatch = staticById.get(item.id)
        const deptKey = (
          ['operations', 'marketing', 'culinary'].includes(item.department)
            ? item.department
            : 'operations'
        ) as Exclude<CareerDepartmentId, 'all'>
        const isDefaultUnchanged =
          staticMatch &&
          item.title === staticMatch.title &&
          item.unit === staticMatch.unit &&
          (item.description || '') === (initialCareers.find((c) => c.id === item.id)?.description || '')

        if (isDefaultUnchanged && staticMatch) {
          return {
            ...staticMatch,
            hrdPhoneDisplay: liveHrdNumbers[unitKey].display,
          }
        }

        return {
          id: item.id,
          title: item.title,
          unit: unitKey,
          department: deptKey,
          departmentLabel: deptLabelMap[deptKey] || item.department,
          locationLabel: item.location || 'Pekanbaru',
          entity:
            unitKey === 'fox-hotel' ? 'FOX HARRIS Hotel Pekanbaru' : 'PekanbaruXchange',
          employmentType: item.type || (language === 'id' ? 'Penuh Waktu' : 'Full-time'),
          hrdLabel:
            unitKey === 'fox-hotel'
              ? CAREER_HRD_WHATSAPP['fox-hotel'].hrdLabelEn
              : CAREER_HRD_WHATSAPP.pekanbaruxchange.hrdLabelEn,
          hrdPhoneDisplay: liveHrdNumbers[unitKey].display,
          summary: item.description || staticMatch?.summary || '',
          responsibilities:
            item.responsibilities && item.responsibilities.length > 0
              ? item.responsibilities
              : staticMatch?.responsibilities || [],
          qualifications:
            item.qualifications && item.qualifications.length > 0
              ? item.qualifications
              : staticMatch?.qualifications || [],
        }
      })
  }, [careersHydrated, cmsCareers, content.vacancies.jobs, language, liveHrdNumbers])

  const activeUnit =
    content.vacancies.units.find((u) => u.id === unit) ?? content.vacancies.units[0]

  const activeDepartment =
    content.vacancies.departments.find((d) => d.id === department) ??
    content.vacancies.departments[0]

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return liveJobs.filter((job) => {
      const matchUnit = unit === 'all' || job.unit === unit
      const matchDept = department === 'all' || job.department === department
      const matchQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.entity.toLowerCase().includes(q) ||
        job.departmentLabel.toLowerCase().includes(q) ||
        job.summary.toLowerCase().includes(q)
      return matchUnit && matchDept && matchQuery
    })
  }, [liveJobs, unit, department, searchQuery])

  const foxHotelDirectWa = `https://wa.me/${liveHrdNumbers['fox-hotel'].number}?text=${encodeURIComponent(
    content.talentPool.foxHotelDirectMessage
  )}`
  const mallDirectWa = `https://wa.me/${liveHrdNumbers.pekanbaruxchange.number}?text=${encodeURIComponent(
    content.talentPool.mallDirectMessage
  )}`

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

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (dialogState) lenis.stop()
    else lenis.start()
  }, [dialogState])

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
    setUnit('all')
    setDepartment('all')
    setSearchQuery('')
  }

  return (
    <>
      <div ref={pageRef} lang={language} className="hm-home-v1 hm-career-v2">
        <main className="main-wrapper">
          {/* 1. Unobstructed Team Hero Banner */}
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

          {/* 3. Open Positions Directory (Filtered strictly by FOX Hotel & Mall) */}
          <section id="positions" className="car-vacancies" aria-label={content.vacancies.heading}>
            <div className="container-main">
              <div className="car-vacancies-wrap">
                <h2 className="car-vacancies-heading">{content.vacancies.heading}</h2>

                {/* Quick 2-Unit Filter Pills + Dropdowns + Search */}
                <div className="car-unit-tabs" role="tablist" aria-label={content.vacancies.unitPlaceholder}>
                  {content.vacancies.units.map((opt) => {
                    const isSelected = opt.id === unit
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        className={`car-unit-tab${isSelected ? ' is-active' : ''}`}
                        onClick={() => setUnit(opt.id)}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>

                {/* Filter Bar */}
                <div ref={filterBarRef} className="car-filter-bar">
                  {/* Unit Dropdown (FOX Hotel vs Mall) */}
                  <div className="car-dropdown">
                    <button
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={openMenu === 'unit'}
                      className="car-dropdown-trigger"
                      onClick={() => setOpenMenu((m) => (m === 'unit' ? null : 'unit'))}
                    >
                      <span>{activeUnit.label}</span>
                      <ChevronDown size={15} className="car-dropdown-chevron" aria-hidden="true" />
                    </button>

                    {openMenu === 'unit' && (
                      <div role="listbox" className="car-dropdown-menu">
                        {content.vacancies.units.map((opt) => {
                          const isSelected = opt.id === unit
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              className={`car-dropdown-option${isSelected ? ' is-active' : ''}`}
                              onClick={() => {
                                setUnit(opt.id)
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
                            <span className="car-job-unit">{job.entity}</span>
                            <span className="car-job-dot" aria-hidden="true" />
                            <span>{job.departmentLabel}</span>
                            <span className="car-job-dot" aria-hidden="true" />
                            <span>{job.employmentType}</span>
                            <span className="car-job-dot" aria-hidden="true" />
                            <span className="car-job-hrd">
                              WA HRD: {job.hrdPhoneDisplay}
                            </span>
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

          {/* 4. Direct HRD WhatsApp (2 Dedicated Units) & Zero-Fee Recruitment Notice */}
          <section className="car-talent" aria-label={content.talentPool.heading}>
            <div className="container-main">
              <div className="car-talent-wrap">
                <div className="car-talent-top">
                  <div className="car-talent-copy">
                    <h2 className="car-talent-heading">{content.talentPool.heading}</h2>
                    <p className="car-talent-body">{content.talentPool.body}</p>
                  </div>

                  <div className="car-talent-actions">
                    <a
                      href={foxHotelDirectWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="car-talent-btn"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      <span className="car-talent-btn-text">
                        <span>{content.talentPool.foxHotelCtaLabel}</span>
                        <small>{liveHrdNumbers['fox-hotel'].display}</small>
                      </span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>

                    <a
                      href={mallDirectWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="car-talent-btn is-outline"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      <span className="car-talent-btn-text">
                        <span>{content.talentPool.mallCtaLabel}</span>
                        <small>{liveHrdNumbers.pekanbaruxchange.display}</small>
                      </span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="car-disclaimer">
                  <ShieldCheck size={16} className="car-disclaimer-icon" aria-hidden="true" />
                  <span>{content.talentPool.disclaimer}</span>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* 5. Unified Minimalist Corporate Footer */}
        <FooterV1Section data={footerData} />
      </div>

      <CareerApplyDialog
        language={language}
        state={dialogState}
        allJobs={liveJobs}
        hrdNumbers={liveHrdNumbers}
        generalRoleValue={content.talentPool.generalRoleValue}
        labels={content.dialog}
        onClose={() => setDialogState(null)}
      />
    </>
  )
}
