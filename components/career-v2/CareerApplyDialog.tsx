'use client'

import { type FormEvent, useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, MessageCircle, X } from 'lucide-react'
import type { HomeLanguage } from '@/lib/home-copy'
import {
  CAREER_HRD_WHATSAPP,
  type CareerJobItem,
  type CareerTargetUnitId,
  type CareerV2Content,
} from '@/lib/career-v2-data'
import { appendCareerApplicantFromPublic } from '@/lib/cms-store'

export interface CareerDialogState {
  mode: 'job' | 'general'
  job: CareerJobItem | null
  unit?: CareerTargetUnitId
}

interface CareerApplyDialogProps {
  language: HomeLanguage
  state: CareerDialogState | null
  allJobs: CareerJobItem[]
  hrdNumbers?: Record<CareerTargetUnitId, { number: string; display: string }>
  generalRoleValue: string
  labels: CareerV2Content['dialog']
  onClose: () => void
}

export function CareerApplyDialog({
  language,
  state,
  allJobs,
  hrdNumbers,
  generalRoleValue,
  labels,
  onClose,
}: CareerApplyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [activeTab, setActiveTab] = useState<'overview' | 'apply'>('overview')
  const [targetUnit, setTargetUnit] = useState<CareerTargetUnitId>('fox-hotel')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [position, setPosition] = useState('')
  const [note, setNote] = useState('')
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null)

  const isOpen = state !== null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen) {
      setSubmittedUrl(null)
      setNote('')
      if (state.mode === 'job' && state.job) {
        setActiveTab('overview')
        setTargetUnit(state.job.unit)
        setPosition(state.job.title)
      } else {
        setActiveTab('apply')
        setTargetUnit(state.unit ?? 'fox-hotel')
        setPosition(generalRoleValue)
      }
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [isOpen, state, generalRoleValue])

  if (!state) {
    return <dialog ref={dialogRef} className="hm-career-dialog" />
  }

  const job = state.job
  const baseHrd = CAREER_HRD_WHATSAPP[targetUnit]
  const activeHrd = {
    ...baseHrd,
    number: hrdNumbers?.[targetUnit]?.number || baseHrd.number,
    display: hrdNumbers?.[targetUnit]?.display || baseHrd.display,
  }
  const activeHrdLabel = language === 'id' ? activeHrd.hrdLabelId : activeHrd.hrdLabelEn
  const unitJobs = allJobs.filter((item) => item.unit === targetUnit)

  const makeWaUrl = (u: CareerTargetUnitId, msg: string) => {
    const digits = hrdNumbers?.[u]?.number || CAREER_HRD_WHATSAPP[u].number
    return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`
  }

  const directJobWaUrl = job
    ? makeWaUrl(
        job.unit,
        language === 'id'
          ? `Halo ${activeHrdLabel}, saya tertarik melamar posisi ${job.title} di ${job.entity}. Mohon informasi lebih lanjut terkait proses rekrutmen.`
          : `Hello ${activeHrdLabel}, I am interested in applying for the ${job.title} position at ${job.entity}. May I receive more information on the recruitment process?`
      )
    : makeWaUrl(
        targetUnit,
        language === 'id'
          ? `Halo ${activeHrdLabel}, saya tertarik melamar pekerjaan di ${activeHrd.unitName}.`
          : `Hello ${activeHrdLabel}, I am interested in applying for a position at ${activeHrd.unitName}.`
      )

  function handleUnitSwitch(nextUnit: CareerTargetUnitId) {
    setTargetUnit(nextUnit)
    const jobsForNext = allJobs.filter((item) => item.unit === nextUnit)
    if (
      position !== generalRoleValue &&
      !jobsForNext.some((item) => item.title === position)
    ) {
      setPosition(generalRoleValue)
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const lines =
      language === 'id'
        ? [
            `Halo ${activeHrdLabel},`,
            '',
            'Saya ingin mengajukan lamaran kerja melalui website PT Halla Mohana:',
            `- Unit Tujuan: ${activeHrd.unitName}`,
            `- Posisi: ${position}`,
            `- Nama Lengkap: ${fullName}`,
            `- Email: ${email}`,
            `- No. Telepon / WA: ${phone}`,
            ...(note.trim() ? [`- Pengantar: ${note.trim()}`] : []),
            '',
            'Saya akan melampirkan CV (PDF) di bawah pesan ini. Terima kasih.',
          ]
        : [
            `Hello ${activeHrdLabel},`,
            '',
            'I would like to submit my job application via the PT Halla Mohana website:',
            `- Target Unit: ${activeHrd.unitName}`,
            `- Position: ${position}`,
            `- Full Name: ${fullName}`,
            `- Email: ${email}`,
            `- Phone / WhatsApp: ${phone}`,
            ...(note.trim() ? [`- Introduction: ${note.trim()}`] : []),
            '',
            'I will attach my CV (PDF) below this message. Thank you.',
          ]

    const waUrl = makeWaUrl(targetUnit, lines.join('\n'))
    appendCareerApplicantFromPublic({
      jobId: job?.id || unitJobs.find((j) => j.title === position)?.id || 'general',
      jobTitle: position,
      unit: targetUnit,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      note: note.trim(),
    })
    setSubmittedUrl(waUrl)
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  const heading = job ? job.title : labels.formHeading
  const subline = job
    ? `${job.entity} · ${job.locationLabel} · ${job.employmentType}`
    : `${activeHrdLabel} · ${activeHrd.display}`

  return (
    <dialog
      ref={dialogRef}
      className="hm-career-dialog"
      aria-label={heading}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="hm-career-dialog-inner">
        <div className="hm-career-dialog-head">
          <div>
            <h3 className="hm-career-dialog-title">{heading}</h3>
            <p className="hm-career-dialog-sub">{subline}</p>
          </div>
          <button
            type="button"
            className="hm-career-dialog-close"
            aria-label={labels.closeLabel}
            onClick={onClose}
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        {job && !submittedUrl && (
          <div className="hm-career-dialog-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'overview'}
              className={`hm-career-dialog-tab${activeTab === 'overview' ? ' is-active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              {labels.overviewTab}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'apply'}
              className={`hm-career-dialog-tab${activeTab === 'apply' ? ' is-active' : ''}`}
              onClick={() => setActiveTab('apply')}
            >
              {labels.applyTab}
            </button>
          </div>
        )}

        <div className="hm-career-dialog-body">
          {submittedUrl ? (
            <div className="hm-career-success">
              <div className="hm-career-success-icon" aria-hidden="true">
                <Check size={24} />
              </div>
              <h3>{labels.successTitle}</h3>
              <p>{labels.successBody}</p>
              <div className="hm-career-hrd-chip">
                <span>{activeHrdLabel}</span>
                <strong>{activeHrd.display}</strong>
              </div>
              <div className="hm-career-success-actions">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hm-career-primary-btn"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>{labels.openWhatsappAgainLabel}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <button type="button" className="hm-career-secondary-btn" onClick={onClose}>
                  {labels.doneLabel}
                </button>
              </div>
            </div>
          ) : job && activeTab === 'overview' ? (
            <div className="hm-career-overview">
              <p className="hm-career-overview-summary">{job.summary}</p>

              <div className="hm-career-overview-section">
                <h4>{labels.responsibilitiesHeading}</h4>
                <ul className="hm-career-overview-list">
                  {job.responsibilities.map((item) => (
                    <li key={item}>
                      <span className="hm-career-overview-dot" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hm-career-overview-section">
                <h4>{labels.qualificationsHeading}</h4>
                <ul className="hm-career-overview-list">
                  {job.qualifications.map((item) => (
                    <li key={item}>
                      <span className="hm-career-overview-dot" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hm-career-hrd-banner">
                <div>
                  <span className="hm-career-hrd-banner-label">{labels.hrdDirectNote}</span>
                  <div className="hm-career-hrd-banner-name">
                    {job.hrdLabel} · <strong>{job.hrdPhoneDisplay}</strong>
                  </div>
                </div>
              </div>

              <div className="hm-career-overview-actions">
                <a
                  href={directJobWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hm-career-primary-btn"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>{labels.chatWhatsappLabel}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="hm-career-secondary-btn"
                  onClick={() => setActiveTab('apply')}
                >
                  <span>{labels.proceedToApplyLabel}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <form className="hm-career-form" onSubmit={handleSubmit}>
              {/* Strict 2-Unit Selector */}
              <div className="hm-career-field">
                <label>{labels.unitLabel} *</label>
                <div className="hm-career-unit-picker" role="radiogroup" aria-label={labels.unitLabel}>
                  {(['fox-hotel', 'pekanbaruxchange'] as CareerTargetUnitId[]).map((unitKey) => {
                    const info = CAREER_HRD_WHATSAPP[unitKey]
                    const waDisplay = hrdNumbers?.[unitKey]?.display || info.display
                    const isSelected = targetUnit === unitKey
                    return (
                      <button
                        key={unitKey}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        className={`hm-career-unit-choice${isSelected ? ' is-active' : ''}`}
                        onClick={() => handleUnitSwitch(unitKey)}
                      >
                        <span className="hm-career-unit-choice-title">{info.unitName}</span>
                        <span className="hm-career-unit-choice-wa">WA HRD: {waDisplay}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="hm-career-field">
                <label htmlFor="car-full-name">{labels.fullNameLabel} *</label>
                <input
                  id="car-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={labels.fullNamePlaceholder}
                />
              </div>

              <div className="hm-career-form-grid">
                <div className="hm-career-field">
                  <label htmlFor="car-email">{labels.emailLabel} *</label>
                  <input
                    id="car-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={labels.emailPlaceholder}
                  />
                </div>

                <div className="hm-career-field">
                  <label htmlFor="car-phone">{labels.phoneLabel} *</label>
                  <input
                    id="car-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={labels.phonePlaceholder}
                  />
                </div>
              </div>

              <div className="hm-career-field">
                <label htmlFor="car-position">{labels.positionLabel} *</label>
                <select
                  id="car-position"
                  required
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                >
                  <option value={generalRoleValue}>{generalRoleValue}</option>
                  {unitJobs.map((item) => (
                    <option key={item.id} value={item.title}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="hm-career-field">
                <label htmlFor="car-note">{labels.noteLabel}</label>
                <textarea
                  id="car-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={labels.notePlaceholder}
                />
              </div>

              <p className="hm-career-cv-note">{labels.cvReminderNote}</p>

              <button type="submit" className="hm-career-primary-btn">
                <MessageCircle size={16} aria-hidden="true" />
                <span>
                  {labels.submitLabel} ({activeHrd.display})
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </dialog>
  )
}
