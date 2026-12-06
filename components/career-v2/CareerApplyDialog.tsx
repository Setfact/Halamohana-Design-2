'use client'

import { type FormEvent, useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Upload, X } from 'lucide-react'
import type { CareerJobItem, CareerV2Content } from '@/lib/career-v2-data'

export interface CareerDialogState {
  mode: 'job' | 'general'
  job: CareerJobItem | null
}

interface CareerApplyDialogProps {
  state: CareerDialogState | null
  allJobs: CareerJobItem[]
  generalRoleValue: string
  labels: CareerV2Content['dialog']
  onClose: () => void
}

export function CareerApplyDialog({
  state,
  allJobs,
  generalRoleValue,
  labels,
  onClose,
}: CareerApplyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [activeTab, setActiveTab] = useState<'overview' | 'apply'>('overview')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [position, setPosition] = useState('')
  const [note, setNote] = useState('')
  const [fileName, setFileName] = useState('')
  const [dragging, setDragging] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const isOpen = state !== null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen) {
      setSubmitted(false)
      setFileName('')
      setNote('')
      if (state.mode === 'job' && state.job) {
        setActiveTab('overview')
        setPosition(state.job.title)
      } else {
        setActiveTab('apply')
        setPosition(generalRoleValue)
      }
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [isOpen, state, generalRoleValue])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  if (!state) {
    return <dialog ref={dialogRef} className="hm-career-dialog" />
  }

  const job = state.job
  const heading = job ? job.title : labels.formHeading
  const subline = job
    ? `${job.locationLabel} · ${job.entity} · ${job.employmentType}`
    : generalRoleValue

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

        {job && !submitted && (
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
          {submitted ? (
            <div className="hm-career-success">
              <div className="hm-career-success-icon" aria-hidden="true">
                <Check size={24} />
              </div>
              <h3>{labels.successTitle}</h3>
              <p>{labels.successBody}</p>
              <button type="button" className="hm-career-primary-btn" onClick={onClose}>
                {labels.doneLabel}
              </button>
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

              <button
                type="button"
                className="hm-career-primary-btn"
                onClick={() => setActiveTab('apply')}
              >
                <span>{labels.proceedToApplyLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <form className="hm-career-form" onSubmit={handleSubmit}>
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
                  {allJobs.map((item) => (
                    <option key={item.id} value={item.title}>
                      {item.title} ({item.locationLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div className="hm-career-field">
                <label htmlFor="car-cv-input">{labels.cvLabel} *</label>
                <label
                  htmlFor="car-cv-input"
                  className={`hm-career-dropzone${dragging ? ' is-dragging' : ''}`}
                  onDragOver={(e) => {
                    e.preventDefault()
                    setDragging(true)
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault()
                    setDragging(false)
                    const file = e.dataTransfer.files?.[0]
                    if (file) setFileName(file.name)
                  }}
                >
                  <Upload size={20} color="#1e7a38" aria-hidden="true" />
                  {fileName ? (
                    <span className="hm-career-dropzone-text">{fileName}</span>
                  ) : (
                    <>
                      <span className="hm-career-dropzone-text">
                        {labels.cvPrompt}{' '}
                        <span className="hm-career-dropzone-browse">{labels.cvBrowse}</span>
                      </span>
                      <span className="hm-career-dropzone-hint">{labels.cvHint}</span>
                    </>
                  )}
                </label>
                <input
                  id="car-cv-input"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) setFileName(file.name)
                  }}
                />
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

              <button type="submit" className="hm-career-primary-btn">
                {labels.submitLabel}
              </button>
            </form>
          )}
        </div>
      </div>
    </dialog>
  )
}
