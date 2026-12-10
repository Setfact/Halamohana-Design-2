'use client'

import Link from 'next/link'
import { type FormEvent, useState } from 'react'
import { NEW_ASSETS, type HomeV1Content } from '@/lib/home-v1-data'

interface FooterV1SectionProps {
  data: HomeV1Content['footer']
}

export function FooterV1Section({ data }: FooterV1SectionProps) {
  const [subscribed, setSubscribed] = useState(false)

  const handleNewsletter = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubscribed(true)
  }

  return (
    <footer className="section_footer">
      <div className="container-main">
        <div className="footer-brand-strip">
          <Link href="/" aria-label="PT Halla Mohana" className="footer-logo-link">
            <img
              src={NEW_ASSETS.logoColor}
              loading="lazy"
              width={165}
              height={156}
              alt="PT Halla Mohana"
              className="footer-logo"
            />
          </Link>
          <p className="footer-member-note">{data.memberBadge}</p>
        </div>

        <div className="footer-main">
          <div className="footer-offices">
            <p className="footer-brand-text">{data.brandText}</p>
            <div className="footer-office-block">
              <div className="footer-office-heading">{data.hqHeading}</div>
              <p className="footer-office-address">{data.hqAddress}</p>
            </div>
            <div className="footer-office-block">
              <div className="footer-office-heading">{data.siteHeading}</div>
              <p className="footer-office-address">{data.siteAddress}</p>
            </div>
          </div>

          <div className="footer-link-columns">
            {data.columns.map((col) => (
              <div key={col.title} className="footer-link-column">
                <div className="footer-column-title">{col.title}</div>
                <div className="footer-link-list">
                  {col.links.map((link) => {
                    const isDirect = link.href.startsWith('mailto:') || link.href.startsWith('tel:')
                    if (isDirect) {
                      return (
                        <a key={link.label} href={link.href} className="footer-link">
                          {link.label}
                        </a>
                      )
                    }
                    return (
                      <Link key={link.label} href={link.href} className="footer-link">
                        {link.label}
                      </Link>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="footer-newsletter">
            <div className="footer-newsletter-title">{data.newsletterTitle}</div>
            {subscribed ? (
              <div className="success-message" role="status">
                <div>{data.newsletterSuccess}</div>
              </div>
            ) : (
              <form className="footer-form" onSubmit={handleNewsletter}>
                <label htmlFor="hm-footer-email" className="footer-form-label">
                  {data.newsletterLabel}
                </label>
                <input
                  id="hm-footer-email"
                  name="email"
                  type="email"
                  placeholder={data.newsletterPlaceholder}
                  required
                  className="footer-input"
                />
                <button type="submit" className="footer-submit">
                  {data.newsletterSubmit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container-main">
          <div className="footer-copyright-bar">
            <div className="footer-copyright-text">{data.copyright}</div>
            <div className="footer-bottom-links">
              {data.bottomLinks.map((item) => (
                <Link key={item.label} href={item.href} className="footer-bottom-link">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
