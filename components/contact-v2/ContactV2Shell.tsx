'use client'

import Link from 'next/link'
import { type FormEvent, useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Building2,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import type { HomeLanguage } from '@/lib/home-copy'
import { homeV1Data } from '@/lib/home-v1-data'
import {
  CONTACT_WHATSAPP,
  contactV2Data,
  type ContactOfficeId,
  type ContactTopicId,
} from '@/lib/contact-v2-data'
import {
  appendContactInquiryFromPublic,
  initialGeneralConfig,
  useCMSState,
} from '@/lib/cms-store'
import type { GeneralConfig } from '@/lib/cms-types'
import { FooterV1Section } from '@/components/home-v1/FooterV1Section'
import '../home-v1/home-v1.css'
import './contact-v2.css'

gsap.registerPlugin(ScrollTrigger)

interface ContactV2ShellProps {
  language: HomeLanguage
}

export function ContactV2Shell({ language }: ContactV2ShellProps) {
  const content = contactV2Data[language]
  const footerData = homeV1Data[language].footer
  const homeHref = language === 'id' ? '/?lang=id' : '/'

  const [activeOffice, setActiveOffice] = useState<ContactOfficeId>('jakarta')
  const [copiedOfficeId, setCopiedOfficeId] = useState<ContactOfficeId | null>(null)

  const [topic, setTopic] = useState<ContactTopicId>('corporate')
  const [fullName, setFullName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [subject, setSubject] = useState(content.formSection.topics[0].defaultSubject)
  const [message, setMessage] = useState('')
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null)

  const pageRef = useRef<HTMLDivElement>(null)
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [cmsConfig, , configHydrated] = useCMSState<GeneralConfig>(
    'general_config',
    initialGeneralConfig
  )

  const liveWhatsApp: Record<
    ContactTopicId,
    { number: string; display: string; labelEn: string; labelId: string }
  > = {
    corporate: {
      ...CONTACT_WHATSAPP.corporate,
      number:
        configHydrated && cmsConfig.whatsappContacts?.corporate
          ? cmsConfig.whatsappContacts.corporate
          : CONTACT_WHATSAPP.corporate.number,
      display:
        configHydrated && cmsConfig.whatsappContacts?.corporateDisplay
          ? cmsConfig.whatsappContacts.corporateDisplay
          : CONTACT_WHATSAPP.corporate.display,
    },
    leasing: {
      ...CONTACT_WHATSAPP.leasing,
      number:
        configHydrated && cmsConfig.whatsappContacts?.pekanbaruXchange
          ? cmsConfig.whatsappContacts.pekanbaruXchange
          : CONTACT_WHATSAPP.leasing.number,
      display:
        configHydrated && cmsConfig.whatsappContacts?.pekanbaruXchangeDisplay
          ? cmsConfig.whatsappContacts.pekanbaruXchangeDisplay
          : CONTACT_WHATSAPP.leasing.display,
    },
    hospitality: {
      ...CONTACT_WHATSAPP.hospitality,
      number:
        configHydrated && cmsConfig.whatsappContacts?.foxHotel
          ? cmsConfig.whatsappContacts.foxHotel
          : CONTACT_WHATSAPP.hospitality.number,
      display:
        configHydrated && cmsConfig.whatsappContacts?.foxHotelDisplay
          ? cmsConfig.whatsappContacts.foxHotelDisplay
          : CONTACT_WHATSAPP.hospitality.display,
    },
  }

  const baseOffice =
    content.locationsSection.offices.find((o) => o.id === activeOffice) ??
    content.locationsSection.offices[0]

  const selectedOffice = {
    ...baseOffice,
    email:
      configHydrated && cmsConfig.autoSendEmail?.sendContactUs
        ? cmsConfig.autoSendEmail.sendContactUs
        : baseOffice.email,
    whatsappLinks:
      baseOffice.id === 'jakarta'
        ? [
            {
              ...baseOffice.whatsappLinks[0],
              display: liveWhatsApp.corporate.display,
              href: `https://wa.me/${liveWhatsApp.corporate.number}?text=${encodeURIComponent(
                language === 'id'
                  ? 'Halo tim PT Halla Mohana, saya ingin menanyakan informasi terkait perusahaan.'
                  : 'Hello PT Halla Mohana team, I would like to inquire about corporate information.'
              )}`,
            },
          ]
        : [
            {
              ...baseOffice.whatsappLinks[0],
              display: liveWhatsApp.hospitality.display,
              href: `https://wa.me/${liveWhatsApp.hospitality.number}?text=${encodeURIComponent(
                language === 'id'
                  ? 'Halo tim FOX HARRIS Hotel Pekanbaru, saya ingin menanyakan informasi kamar atau acara MICE.'
                  : 'Hello FOX HARRIS Hotel Pekanbaru team, I would like to inquire about rooms or MICE events.'
              )}`,
            },
            {
              ...baseOffice.whatsappLinks[1],
              display: liveWhatsApp.leasing.display,
              href: `https://wa.me/${liveWhatsApp.leasing.number}?text=${encodeURIComponent(
                language === 'id'
                  ? 'Halo tim PekanbaruXchange, saya ingin menanyakan informasi sewa ruang ritel atau acara mal.'
                  : 'Hello PekanbaruXchange team, I would like to inquire about retail leasing or mall events.'
              )}`,
            },
          ],
  }

  useEffect(() => {
    const preset = content.formSection.topics.find((t) => t.id === topic)
    if (preset) {
      setSubject(preset.defaultSubject)
    }
    // Sync default subject when language switches cleanly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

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

      gsap.from('.con-loc-head > *', {
        y: 14,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    }, root)

    return () => {
      ctx.revert()
      if (tickerFn) gsap.ticker.remove(tickerFn)
      lenis?.destroy()
      document.documentElement.classList.remove('lenis')
    }
  }, [language])

  async function handleCopyAddress() {
    const fullAddress = selectedOffice.addressLines.join(', ')
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(fullAddress)
      }
    } catch {
      // Clipboard fallback ignored silently if blocked by browser policy
    }
    setCopiedOfficeId(selectedOffice.id)
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    copyTimerRef.current = setTimeout(() => {
      setCopiedOfficeId(null)
    }, 2200)
  }

  function handleSelectTopic(next: ContactTopicId) {
    setTopic(next)
    const preset = content.formSection.topics.find((t) => t.id === next)
    if (
      preset &&
      (!subject.trim() ||
        content.formSection.topics.some((t) => t.defaultSubject === subject))
    ) {
      setSubject(preset.defaultSubject)
    }
  }

  const activeTopicWa = liveWhatsApp[topic]

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const topicLabel =
      content.formSection.topics.find((t) => t.id === topic)?.label ?? topic
    const recipientName =
      language === 'id' ? activeTopicWa.labelId : activeTopicWa.labelEn

    const lines =
      language === 'id'
        ? [
            `Halo tim ${recipientName},`,
            '',
            'Saya menghubungi melalui halaman Contact Us PT Halla Mohana:',
            `- Topik: ${topicLabel}`,
            `- Nama: ${fullName}`,
            ...(company.trim() ? [`- Perusahaan / Brand: ${company.trim()}`] : []),
            `- Email: ${email}`,
            `- Telepon / WA: ${phone}`,
            `- Subjek: ${subject}`,
            '',
            message.trim(),
          ]
        : [
            `Hello ${recipientName} team,`,
            '',
            'I am reaching out via the PT Halla Mohana Contact Us page:',
            `- Topic: ${topicLabel}`,
            `- Full Name: ${fullName}`,
            ...(company.trim() ? [`- Company / Brand: ${company.trim()}`] : []),
            `- Email: ${email}`,
            `- Phone / WhatsApp: ${phone}`,
            `- Subject: ${subject}`,
            '',
            message.trim(),
          ]

    appendContactInquiryFromPublic({
      fullName: fullName.trim(),
      company: company.trim() || undefined,
      topic,
      phone: phone.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    })

    const url = `https://wa.me/${activeTopicWa.number}?text=${encodeURIComponent(lines.join('\n'))}`
    setWhatsappUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  function handleReset() {
    setWhatsappUrl(null)
    setFullName('')
    setCompany('')
    setEmail('')
    setPhone('')
    const preset = content.formSection.topics.find((t) => t.id === topic)
    setSubject(preset?.defaultSubject ?? '')
    setMessage('')
  }

  const isCopied = copiedOfficeId === selectedOffice.id

  return (
    <div ref={pageRef} lang={language} className="hm-home-v1 hm-contact-v2">
      <main className="main-wrapper">
        {/* 1. Minimalist 2-Location Office Card & Interactive Map */}
        <section className="con-loc-stage" aria-label={content.locationsSection.heading}>
          <div className="container-main">
            <div className="con-loc-top">
              <div className="con-loc-head">
                <nav aria-label="Breadcrumb" className="con-breadcrumb">
                  <Link href={homeHref}>{content.breadcrumbHome}</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">{content.breadcrumbCurrent}</span>
                </nav>
                <h1 className="con-loc-title">{content.locationsSection.heading}</h1>
                <p className="con-loc-subtitle">{content.locationsSection.subtitle}</p>
              </div>

              <div
                className="con-loc-switcher"
                role="tablist"
                aria-label={content.locationsSection.heading}
              >
                {content.locationsSection.offices.map((office) => {
                  const isActive = office.id === activeOffice
                  const Icon = office.id === 'jakarta' ? Building2 : MapPin
                  return (
                    <button
                      key={office.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`con-loc-tab${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveOffice(office.id)}
                    >
                      <Icon size={15} aria-hidden="true" />
                      <span>{office.tabLabel}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="con-loc-grid">
              {/* Left Office Information Card */}
              <div
                className="con-office-card"
                role="tabpanel"
                aria-label={selectedOffice.officeTitle}
              >
                <div className="con-office-head">
                  <span className="con-office-region">{selectedOffice.regionLabel}</span>
                  <h2 className="con-office-title">{selectedOffice.officeTitle}</h2>
                  <p className="con-office-sub">{selectedOffice.officeSubtitle}</p>
                </div>

                {/* Address Box with Copy Button */}
                <div className="con-detail-group">
                  <div className="con-detail-label-row">
                    <span className="con-detail-label">
                      <MapPin size={13} aria-hidden="true" />
                      {content.locationsSection.addressLabel}
                    </span>
                    <button
                      type="button"
                      className={`con-copy-btn${isCopied ? ' is-copied' : ''}`}
                      onClick={handleCopyAddress}
                    >
                      {isCopied ? (
                        <Check size={13} aria-hidden="true" />
                      ) : (
                        <Copy size={13} aria-hidden="true" />
                      )}
                      <span>
                        {isCopied
                          ? content.locationsSection.copiedLabel
                          : content.locationsSection.copyAddressLabel}
                      </span>
                    </button>
                  </div>

                  <address className="con-box con-address-box">
                    {selectedOffice.addressLines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </address>
                </div>

                {/* 2-Column Phone & Official Email Boxes */}
                <div className="con-meta-pair">
                  <div className="con-box con-meta-box">
                    <span className="con-meta-label">
                      {content.locationsSection.phoneLabel}
                    </span>
                    <div className="con-meta-list">
                      {selectedOffice.phones.map((item) => (
                        <a key={item.href} href={item.href} className="con-meta-link">
                          <Phone size={13} className="con-meta-icon" aria-hidden="true" />
                          <span>
                            {item.shortLabel ? (
                              <>
                                <span className="con-meta-prefix">{item.shortLabel}: </span>
                                {item.display}
                              </>
                            ) : (
                              item.display
                            )}
                          </span>
                        </a>
                      ))}
                      {selectedOffice.fax && (
                        <div className="con-meta-subline">
                          <span className="con-meta-prefix">Fax: </span>
                          <span>{selectedOffice.fax}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="con-box con-meta-box">
                    <span className="con-meta-label">
                      {content.locationsSection.emailLabel}
                    </span>
                    <div className="con-meta-list">
                      <a
                        href={`mailto:${selectedOffice.email}`}
                        className="con-meta-link"
                      >
                        <Mail size={13} className="con-meta-icon" aria-hidden="true" />
                        <span>{selectedOffice.email}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Operating Hours Box */}
                <div className="con-box con-hours-box">
                  <Clock size={15} className="con-hours-icon" aria-hidden="true" />
                  <div className="con-hours-copy">
                    <span className="con-meta-label">
                      {content.locationsSection.hoursLabel}
                    </span>
                    <p>{selectedOffice.hours}</p>
                  </div>
                </div>

                {/* Direct WhatsApp + Google Maps Actions */}
                <div className="con-office-actions">
                  <div className="con-wa-links">
                    {selectedOffice.whatsappLinks.map((wa) => (
                      <a
                        key={wa.label}
                        href={wa.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="con-wa-cta"
                      >
                        <MessageCircle size={15} aria-hidden="true" />
                        <span>{wa.label}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </div>

                  <a
                    href={selectedOffice.mapsExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="con-maps-cta"
                  >
                    <span>{content.locationsSection.directionsCtaLabel}</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Live Interactive Map Frame */}
              <div className="con-map-frame-wrap">
                <iframe
                  key={selectedOffice.id}
                  title={selectedOffice.mapTitle}
                  src={selectedOffice.mapEmbedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="con-map-iframe"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Minimalist Underline-Input Inquiry Form Section */}
        <section className="con-form-band" aria-label={content.formSection.heading}>
          <div className="container-main">
            <div className="con-form-grid">
              {/* Left Column: Form Heading + WBS Pointer */}
              <div className="con-form-intro">
                <h2 className="con-form-heading">{content.formSection.heading}</h2>
                <p className="con-form-subtitle">{content.formSection.subtitle}</p>

                <div className="con-wbs-link-box">
                  <span>{content.formSection.wbsPrompt}</span>
                  <Link href={content.formSection.wbsHref} className="con-wbs-link">
                    <span>{content.formSection.wbsLinkLabel}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Clean Underline-Input Form */}
              <div className="con-form-wrap">
                {whatsappUrl ? (
                  <div className="con-success" role="status" aria-live="polite">
                    <div className="con-success-icon" aria-hidden="true">
                      <Check size={22} />
                    </div>
                    <h3>{content.formSection.successTitle}</h3>
                    <p>{content.formSection.successBody}</p>
                    <div className="con-success-actions">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="con-submit-btn"
                      >
                        <MessageCircle size={15} aria-hidden="true" />
                        <span>{content.formSection.openWhatsappLabel}</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        className="con-reset-btn"
                        onClick={handleReset}
                      >
                        {content.formSection.resetLabel}
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="con-form-lead">{content.formSection.introLabel}:</p>

                    <div
                      className="con-topics"
                      role="group"
                      aria-label={content.formSection.topicLabel}
                    >
                      {content.formSection.topics.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={topic === item.id}
                          className={`con-topic-btn${topic === item.id ? ' is-active' : ''}`}
                          onClick={() => handleSelectTopic(item.id)}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>

                    <form className="con-form" onSubmit={handleSubmit}>
                      <div className="con-field">
                        <label htmlFor="con-name">
                          {content.formSection.fullNameLabel}
                          <span className="con-req" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          id="con-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={content.formSection.fullNamePlaceholder}
                        />
                      </div>

                      <div className="con-field">
                        <label htmlFor="con-company">
                          {content.formSection.companyLabel}
                        </label>
                        <input
                          id="con-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder={content.formSection.companyPlaceholder}
                        />
                      </div>

                      <div className="con-field">
                        <label htmlFor="con-email">
                          {content.formSection.emailLabel}
                          <span className="con-req" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          id="con-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={content.formSection.emailPlaceholder}
                        />
                      </div>

                      <div className="con-field">
                        <label htmlFor="con-phone">
                          {content.formSection.phoneLabel}
                          <span className="con-req" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          id="con-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={content.formSection.phonePlaceholder}
                        />
                      </div>

                      <div className="con-field is-full">
                        <label htmlFor="con-subject">
                          {content.formSection.subjectLabel}
                          <span className="con-req" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          id="con-subject"
                          type="text"
                          required
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder={content.formSection.subjectPlaceholder}
                        />
                      </div>

                      <div className="con-field is-full">
                        <label htmlFor="con-message">
                          {content.formSection.messageLabel}
                          <span className="con-req" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <textarea
                          id="con-message"
                          required
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={content.formSection.messagePlaceholder}
                        />
                      </div>

                      <div className="con-submit-row">
                        <button type="submit" className="con-submit-btn">
                          <MessageCircle size={15} aria-hidden="true" />
                          <span>
                            {content.formSection.submitLabel} ({activeTopicWa.display})
                          </span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 3. Unified Clean Light Corporate Footer */}
      <FooterV1Section data={footerData} />
    </div>
  )
}
