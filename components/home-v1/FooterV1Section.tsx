'use client'

import Link from 'next/link'
import { NEW_ASSETS, type HomeV1Content } from '@/lib/home-v1-data'
import { initialGeneralConfig, useCMSState } from '@/lib/cms-store'
import type { GeneralConfig } from '@/lib/cms-types'

interface FooterV1SectionProps {
  data: HomeV1Content['footer']
}

export function FooterV1Section({ data }: FooterV1SectionProps) {
  const [cmsConfig, , hydrated] = useCMSState<GeneralConfig>(
    'general_config',
    initialGeneralConfig
  )

  const footerLogo = hydrated && cmsConfig.footerLogo ? cmsConfig.footerLogo : NEW_ASSETS.logoColor
  const phoneDisplay =
    hydrated && cmsConfig.officeInfo?.phone ? cmsConfig.officeInfo.phone : data.phoneDisplay
  const phoneHref = `tel:${phoneDisplay.replace(/[^+\d]/g, '')}`
  const emailDisplay =
    hydrated && cmsConfig.autoSendEmail?.sendContactUs
      ? cmsConfig.autoSendEmail.sendContactUs
      : data.emailDisplay
  const emailHref = `mailto:${emailDisplay}`
  const copyrightText =
    hydrated && cmsConfig.copyright && cmsConfig.copyright !== initialGeneralConfig.copyright
      ? cmsConfig.copyright
      : data.copyright

  const offices = data.offices.map((office, idx) => {
    if (!hydrated) return office
    if (
      idx === 0 &&
      cmsConfig.officeInfo?.address &&
      cmsConfig.officeInfo.address !== initialGeneralConfig.officeInfo.address
    ) {
      return { ...office, lines: cmsConfig.officeInfo.address.split(',').map((s) => s.trim()) }
    }
    if (
      idx === 1 &&
      cmsConfig.sideOfficeInfo?.address &&
      cmsConfig.sideOfficeInfo.address !== initialGeneralConfig.sideOfficeInfo.address
    ) {
      return {
        ...office,
        lines: cmsConfig.sideOfficeInfo.address.split(',').map((s) => s.trim()),
      }
    }
    return office
  })

  return (
    <footer className="section_footer" aria-label="Site footer">
      <div className="container-main">
        {/* Top Corporate Identity Bar */}
        <div className="footer-brand-strip">
          <Link href={data.homeHref} aria-label="PT Halla Mohana" className="footer-logo-link">
            <img
              src={footerLogo}
              loading="lazy"
              width={165}
              height={156}
              alt="PT Halla Mohana"
              className="footer-logo"
            />
          </Link>
          <p className="footer-member-note">
            {data.memberPrefix} <strong>{data.memberGroup}</strong>
          </p>
        </div>

        {/* Main Corporate Information & Sitemap */}
        <div className="footer-main">
          <div className="footer-company">
            <div className="footer-company-name">{data.companyName}</div>

            <div className="footer-office-list">
              {offices.map((office) => (
                <div key={office.heading} className="footer-office-block">
                  <div className="footer-office-heading">{office.heading}</div>
                  <address className="footer-office-address">
                    {office.lines.map((line) => (
                      <span key={line} className="footer-address-line">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              ))}
            </div>

            <div className="footer-direct-contact">
              <a href={phoneHref} className="footer-contact-line">
                <span className="footer-contact-prefix">{data.phoneLabel}</span> {phoneDisplay}
              </a>
              <a href={emailHref} className="footer-contact-line">
                <span className="footer-contact-prefix">{data.emailLabel}</span> {emailDisplay}
              </a>
            </div>
          </div>

          <nav className="footer-link-columns" aria-label="Footer navigation">
            {data.columns.map((col, colIndex) => (
              <div key={colIndex} className="footer-link-column">
                {col.groups.map((group) => (
                  <div
                    key={group.title}
                    className={
                      group.links && group.links.length > 0
                        ? 'footer-nav-group'
                        : 'footer-nav-group is-standalone'
                    }
                  >
                    {group.href ? (
                      <Link href={group.href} className="footer-column-title is-link">
                        {group.title}
                      </Link>
                    ) : (
                      <div className="footer-column-title">{group.title}</div>
                    )}

                    {group.links && group.links.length > 0 && (
                      <ul className="footer-link-list">
                        {group.links.map((link) => (
                          <li key={link.label}>
                            <Link href={link.href} className="footer-link">
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </nav>
        </div>

        {/* Minimalist Copyright Bar */}
        <div className="footer-bottom">
          <p className="footer-copyright-text">{copyrightText}</p>
        </div>
      </div>
    </footer>
  )
}
