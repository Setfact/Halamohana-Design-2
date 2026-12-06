'use client'

import { type FormEvent, useState } from 'react'
import type { HomeV1Content } from '@/lib/home-v1-data'
import { EmailIcon, PhoneIcon, SelectArrowIcon } from './Icons'

type InquiryTab = 'corporate' | 'leasing' | 'events'

interface InquirySectionProps {
  data: HomeV1Content['inquiry']
}

export function InquirySection({ data }: InquirySectionProps) {
  const [activeTab, setActiveTab] = useState<InquiryTab>('corporate')
  const [submittedTab, setSubmittedTab] = useState<Record<InquiryTab, boolean>>({
    corporate: false,
    leasing: false,
    events: false,
  })

  const handleSubmit = (tab: InquiryTab) => (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmittedTab((prev) => ({ ...prev, [tab]: true }))
  }

  const resetTab = (tab: InquiryTab) => {
    setSubmittedTab((prev) => ({ ...prev, [tab]: false }))
  }

  const f = data.fields

  return (
    <section id="inquiry" className="section_cta">
      <div className="container-main">
        <div className="cta-card">
          <div className="cta-content">
            <div className="section-header">
              <div className="section-eyebrow">
                <div className="section-eyebrow-dot is-green" />
                <div className="section-eyebrow-text is-green">{data.eyebrow}</div>
              </div>
              <h2 className="heading-style-2">{data.title}</h2>
              <p className="cta-subtitle">{data.subtitle}</p>
            </div>

            <div className="cta-contact-list">
              <a href="mailto:info@hallamohana.co.id" className="cta-contact-link">
                <div className="cta-contact-icon">
                  <span className="cta-contact-svg">
                    <EmailIcon />
                  </span>
                </div>
                <div className="cta-contact-info">
                  <div className="cta-contact-label">{data.emailLabel}</div>
                  <div className="cta-contact-value">info@hallamohana.co.id</div>
                </div>
              </a>

              <div className="cta-contact-divider" />

              <a href="tel:+622129976700" className="cta-contact-link">
                <div className="cta-contact-icon">
                  <span className="cta-contact-svg">
                    <PhoneIcon />
                  </span>
                </div>
                <div className="cta-contact-info">
                  <div className="cta-contact-label">{data.phoneJakartaLabel}</div>
                  <div className="cta-contact-value">+62 21 2997 6700</div>
                </div>
              </a>

              <div className="cta-contact-divider" />

              <a href="tel:+627617415999" className="cta-contact-link">
                <div className="cta-contact-icon">
                  <span className="cta-contact-svg">
                    <PhoneIcon />
                  </span>
                </div>
                <div className="cta-contact-info">
                  <div className="cta-contact-label">{data.phonePekanbaruLabel}</div>
                  <div className="cta-contact-value">+62 761 741 5999</div>
                </div>
              </a>
            </div>
          </div>

          <div className="cta-form-area">
            <div>
              <div className="cta-form-tabs" role="tablist" aria-label={data.tablistLabel}>
                {data.tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`cta-form-tab${activeTab === tab.id ? ' is-active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === 'corporate' && (
                <div role="tabpanel">
                  {submittedTab.corporate ? (
                    <div className="success-message" role="status">
                      <div>{data.successMessage}</div>
                      <button type="button" className="success-reset-btn" onClick={() => resetTab('corporate')}>
                        {data.resetLabel}
                      </button>
                    </div>
                  ) : (
                    <form className="cta-form" onSubmit={handleSubmit('corporate')}>
                      <div className="cta-form-row">
                        <div className="cta-form-field">
                          <label htmlFor="corp-first-name" className="cta-form-label">
                            {f.firstName}
                          </label>
                          <input
                            id="corp-first-name"
                            name="firstName"
                            type="text"
                            placeholder={f.placeholders.firstName}
                            required
                            className="cta-form-input"
                          />
                        </div>
                        <div className="cta-form-field">
                          <label htmlFor="corp-last-name" className="cta-form-label">
                            {f.lastName}
                          </label>
                          <input
                            id="corp-last-name"
                            name="lastName"
                            type="text"
                            placeholder={f.placeholders.lastName}
                            className="cta-form-input"
                          />
                        </div>
                      </div>

                      <div className="cta-form-row">
                        <div className="cta-form-field">
                          <label htmlFor="corp-email" className="cta-form-label">
                            {f.email}
                          </label>
                          <input
                            id="corp-email"
                            name="email"
                            type="email"
                            placeholder={f.placeholders.email}
                            required
                            className="cta-form-input"
                          />
                        </div>
                        <div className="cta-form-field">
                          <label htmlFor="corp-phone" className="cta-form-label">
                            {f.phone}
                          </label>
                          <input
                            id="corp-phone"
                            name="phone"
                            type="tel"
                            placeholder={f.placeholders.phone}
                            className="cta-form-input"
                          />
                        </div>
                      </div>

                      <div className="cta-form-field">
                        <label htmlFor="corp-company" className="cta-form-label">
                          {f.company}
                        </label>
                        <input
                          id="corp-company"
                          name="company"
                          type="text"
                          placeholder={f.placeholders.company}
                          className="cta-form-input"
                        />
                      </div>

                      <div className="cta-form-field">
                        <label htmlFor="corp-message" className="cta-form-label">
                          {f.message}
                        </label>
                        <textarea
                          id="corp-message"
                          name="message"
                          required
                          placeholder={f.placeholders.corporateMessage}
                          className="cta-form-input is-textarea"
                        />
                      </div>

                      <button type="submit" className="cta-form-submit">
                        {f.submit}
                      </button>
                    </form>
                  )}
                </div>
              )}

              {activeTab === 'leasing' && (
                <div role="tabpanel">
                  {submittedTab.leasing ? (
                    <div className="success-message" role="status">
                      <div>{data.successMessage}</div>
                      <button type="button" className="success-reset-btn" onClick={() => resetTab('leasing')}>
                        {data.resetLabel}
                      </button>
                    </div>
                  ) : (
                    <form className="cta-form" onSubmit={handleSubmit('leasing')}>
                      <div className="cta-form-row">
                        <div className="cta-form-field">
                          <label htmlFor="lease-first-name" className="cta-form-label">
                            {f.firstName}
                          </label>
                          <input
                            id="lease-first-name"
                            name="firstName"
                            type="text"
                            placeholder={f.placeholders.firstName}
                            required
                            className="cta-form-input"
                          />
                        </div>
                        <div className="cta-form-field">
                          <label htmlFor="lease-company" className="cta-form-label">
                            {f.company}
                          </label>
                          <input
                            id="lease-company"
                            name="company"
                            type="text"
                            placeholder={f.placeholders.company}
                            required
                            className="cta-form-input"
                          />
                        </div>
                      </div>

                      <div className="cta-form-row">
                        <div className="cta-form-field">
                          <label htmlFor="lease-email" className="cta-form-label">
                            {f.email}
                          </label>
                          <input
                            id="lease-email"
                            name="email"
                            type="email"
                            placeholder={f.placeholders.email}
                            required
                            className="cta-form-input"
                          />
                        </div>
                        <div className="cta-form-field">
                          <label htmlFor="lease-phone" className="cta-form-label">
                            {f.phone}
                          </label>
                          <input
                            id="lease-phone"
                            name="phone"
                            type="tel"
                            placeholder={f.placeholders.phone}
                            className="cta-form-input"
                          />
                        </div>
                      </div>

                      <div className="cta-form-row">
                        <div className="cta-form-field">
                          <label htmlFor="lease-category" className="cta-form-label">
                            {f.spaceType}
                          </label>
                          <select id="lease-category" name="spaceType" className="cta-form-input">
                            {f.spaceTypes.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          <span className="cta-select-arrow">
                            <SelectArrowIcon />
                          </span>
                        </div>

                        <div className="cta-form-field">
                          <label htmlFor="lease-area" className="cta-form-label">
                            {f.areaRange}
                          </label>
                          <select id="lease-area" name="areaRange" className="cta-form-input">
                            {f.areaRanges.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          <span className="cta-select-arrow">
                            <SelectArrowIcon />
                          </span>
                        </div>
                      </div>

                      <div className="cta-form-field">
                        <label htmlFor="lease-message" className="cta-form-label">
                          {f.message}
                        </label>
                        <textarea
                          id="lease-message"
                          name="message"
                          required
                          placeholder={f.placeholders.leasingMessage}
                          className="cta-form-input is-textarea"
                        />
                      </div>

                      <button type="submit" className="cta-form-submit">
                        {f.submit}
                      </button>
                    </form>
                  )}
                </div>
              )}

              {activeTab === 'events' && (
                <div role="tabpanel">
                  {submittedTab.events ? (
                    <div className="success-message" role="status">
                      <div>{data.successMessage}</div>
                      <button type="button" className="success-reset-btn" onClick={() => resetTab('events')}>
                        {data.resetLabel}
                      </button>
                    </div>
                  ) : (
                    <form className="cta-form" onSubmit={handleSubmit('events')}>
                      <div className="cta-form-row">
                        <div className="cta-form-field">
                          <label htmlFor="ev-first-name" className="cta-form-label">
                            {f.firstName}
                          </label>
                          <input
                            id="ev-first-name"
                            name="firstName"
                            type="text"
                            placeholder={f.placeholders.firstName}
                            required
                            className="cta-form-input"
                          />
                        </div>
                        <div className="cta-form-field">
                          <label htmlFor="ev-email" className="cta-form-label">
                            {f.email}
                          </label>
                          <input
                            id="ev-email"
                            name="email"
                            type="email"
                            placeholder={f.placeholders.email}
                            required
                            className="cta-form-input"
                          />
                        </div>
                      </div>

                      <div className="cta-form-row">
                        <div className="cta-form-field">
                          <label htmlFor="ev-type" className="cta-form-label">
                            {f.eventType}
                          </label>
                          <select id="ev-type" name="eventType" className="cta-form-input">
                            {f.eventTypes.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          <span className="cta-select-arrow">
                            <SelectArrowIcon />
                          </span>
                        </div>
                        <div className="cta-form-field">
                          <label htmlFor="ev-date" className="cta-form-label">
                            {f.eventDate}
                          </label>
                          <input
                            id="ev-date"
                            name="eventDate"
                            type="text"
                            placeholder={f.placeholders.eventDate}
                            className="cta-form-input"
                          />
                        </div>
                      </div>

                      <div className="cta-form-field">
                        <label htmlFor="ev-message" className="cta-form-label">
                          {f.message}
                        </label>
                        <textarea
                          id="ev-message"
                          name="message"
                          required
                          placeholder={f.placeholders.eventsMessage}
                          className="cta-form-input is-textarea"
                        />
                      </div>

                      <button type="submit" className="cta-form-submit">
                        {f.submit}
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
