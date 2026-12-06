import { Briefcase, Globe, Handshake, Scale, ShieldCheck, Users } from 'lucide-react'
import type { AboutV2Content, EthicsStakeholder } from '@/lib/about-v2-data'
import { PrimaryButton } from '@/components/home-v1/PrimaryButton'

interface AboutEthicsPanelProps {
  data: AboutV2Content['codeOfEthics']
}

function StakeholderIcon({ type }: { type: EthicsStakeholder['icon'] }) {
  switch (type) {
    case 'customers':
      return <Users size={18} strokeWidth={1.65} aria-hidden="true" />
    case 'suppliers':
      return <Handshake size={18} strokeWidth={1.65} aria-hidden="true" />
    case 'communities':
      return <Globe size={18} strokeWidth={1.65} aria-hidden="true" />
    case 'employees':
      return <Briefcase size={18} strokeWidth={1.65} aria-hidden="true" />
  }
}

export function AboutEthicsPanel({ data }: AboutEthicsPanelProps) {
  return (
    <div className="about-ethics-split">
      {/* Photo-Free Sticky Editorial Left Column */}
      <div className="about-ethics-left" data-about-reveal="">
        <div className="section-eyebrow">
          <div className="section-eyebrow-dot" />
          <div className="section-eyebrow-text">{data.eyebrow}</div>
        </div>
        <h2 className="heading-style-2">{data.heading}</h2>
        <p className="about-section-lead">{data.lead}</p>
        <div className="about-values-rule" aria-hidden="true" />

        <div className="about-ethics-badge">
          <ShieldCheck size={15} strokeWidth={1.8} aria-hidden="true" />
          <span>{data.badge}</span>
        </div>
      </div>

      {/* Right Column: Official Verbatim Conduct Principles + Stakeholder Scope + WBS CTA */}
      <div className="about-ethics-right">
        <div className="about-ethics-principles">
          {data.principles.map((principle, idx) => (
            <article
              key={principle.id}
              className={`about-ethics-card${idx === 1 ? ' is-coral' : ''}`}
              data-about-reveal=""
            >
              <div className="about-ethics-card-head">
                <span className="about-ethics-icon">
                  {principle.icon === 'fairness' ? (
                    <Scale size={19} strokeWidth={1.65} aria-hidden="true" />
                  ) : (
                    <ShieldCheck size={19} strokeWidth={1.65} aria-hidden="true" />
                  )}
                </span>
                <h3 className="about-ethics-title">{principle.title}</h3>
              </div>
              <p className="about-ethics-body">{principle.body}</p>
            </article>
          ))}
        </div>

        <div className="about-stakeholders-block">
          <h3 className="about-stakeholders-heading" data-about-reveal="">
            {data.stakeholderHeading}
          </h3>
          <div className="about-stakeholders-grid">
            {data.stakeholders.map((item) => (
              <article key={item.id} className="about-stakeholder-card" data-about-reveal="">
                <span className="about-stakeholder-icon">
                  <StakeholderIcon type={item.icon} />
                </span>
                <h4 className="about-stakeholder-title">{item.title}</h4>
                <p className="about-stakeholder-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="about-ethics-cta" data-about-reveal="">
          <div className="section-eyebrow">
            <div className="section-eyebrow-dot is-white" />
            <div className="section-eyebrow-text is-white">{data.ctaEyebrow}</div>
          </div>
          <h3 className="about-ethics-cta-title">{data.ctaTitle}</h3>
          <p className="about-ethics-cta-body">{data.ctaBody}</p>
          <div className="about-ethics-cta-actions">
            <PrimaryButton label={data.primaryCtaLabel} href={data.primaryCtaHref} variant="coral" />
            <PrimaryButton
              label={data.secondaryCtaLabel}
              href={data.secondaryCtaHref}
              variant="outline-white"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
