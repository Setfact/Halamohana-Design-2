import { NEW_ASSETS, type HomeV1Content } from '@/lib/home-v1-data'
import { PrimaryButton } from './PrimaryButton'

interface GovernanceCareerSectionProps {
  data: HomeV1Content['governanceCareer']
}

function IntegrityArcGraphic() {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className="wbs-shield-svg"
    >
      <circle cx="120" cy="120" r="108" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
      <circle cx="120" cy="120" r="82" stroke="rgba(255,255,255,0.24)" strokeWidth="1.5" strokeDasharray="8 6" />
      <path
        d="M120 44L176 66V116C176 154 152 184 120 198C88 184 64 154 64 116V66L120 44Z"
        fill="rgba(255,255,255,0.1)"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <path
        d="M96 121L112 137L147 102"
        stroke="#9BB537"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="192" cy="56" r="7" fill="#D92D52" />
    </svg>
  )
}

export function GovernanceCareerSection({ data }: GovernanceCareerSectionProps) {
  return (
    <section id="governance" className="section_governance">
      <div className="container-main">
        <div className="gov-stack">
          {/* 6A: People & Career Split */}
          <div className="career-split">
            <div className="career-copy">
              <div className="section-eyebrow">
                <div className="section-eyebrow-dot" />
                <div className="section-eyebrow-text">{data.careerEyebrow}</div>
              </div>
              <h2 className="heading-style-2">{data.careerTitle}</h2>
              <p className="career-text">{data.careerBody}</p>
              <PrimaryButton label={data.careerCtaLabel} href={data.careerCtaHref} variant="green" />
            </div>

            <div className="career-media-wrap">
              <img
                src={NEW_ASSETS.teamLobby}
                loading="lazy"
                width={1774}
                height={887}
                alt={data.careerImageAlt}
                className="career-media-img"
              />
              <div className="career-media-feather" aria-hidden="true" />
            </div>
          </div>

          {/* 6B: Good Corporate Governance Pillars */}
          <div className="gcg-block">
            <div className="section-header is-narrow">
              <div className="section-eyebrow">
                <div className="section-eyebrow-dot is-green" />
                <div className="section-eyebrow-text is-green">{data.gcgEyebrow}</div>
              </div>
              <h2 className="heading-style-2">{data.gcgTitle}</h2>
            </div>

            <div className="gcg-grid">
              {data.gcgPillars.map((pillar) => (
                <article key={pillar.code} className="gcg-card">
                  <div className="gcg-code">{pillar.code}</div>
                  <h3 className="gcg-card-title">{pillar.title}</h3>
                  <p className="gcg-card-desc">{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>

          {/* 6C: Signature Corporate Whistle Blowing System Banner */}
          <div className="wbs-banner">
            <div className="wbs-content">
              <div className="section-eyebrow">
                <div className="section-eyebrow-dot is-white" />
                <div className="section-eyebrow-text is-white">{data.wbsEyebrow}</div>
              </div>
              <h2 className="heading-style-2 text-color-white">{data.wbsTitle}</h2>
              <p className="wbs-body">{data.wbsBody}</p>
              <div className="wbs-actions">
                <PrimaryButton label={data.wbsPrimaryCta} href={data.wbsPrimaryHref} variant="coral" />
                <PrimaryButton label={data.wbsSecondaryCta} href={data.wbsSecondaryHref} variant="outline-white" />
              </div>
            </div>

            <div className="wbs-graphic" aria-hidden="true">
              <IntegrityArcGraphic />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
