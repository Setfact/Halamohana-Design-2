import { NEW_ASSETS, type HomeV1Content } from '@/lib/home-v1-data'
import { PrimaryButton } from './PrimaryButton'

interface GovernanceCareerSectionProps {
  data: HomeV1Content['governanceCareer']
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

          {/* 6C: Pure Minimalist Corporate Whistle Blowing System Banner */}
          <div className="wbs-banner">
            <div className="wbs-content">
              <div className="section-eyebrow">
                <div className="section-eyebrow-dot is-white" />
                <div className="section-eyebrow-text is-white">{data.wbsEyebrow}</div>
              </div>
              <h2 className="heading-style-2 text-color-white">{data.wbsTitle}</h2>
              <p className="wbs-body">{data.wbsBody}</p>
            </div>

            <div className="wbs-actions">
              <PrimaryButton label={data.wbsPrimaryCta} href={data.wbsPrimaryHref} variant="coral" />
              <PrimaryButton label={data.wbsSecondaryCta} href={data.wbsSecondaryHref} variant="outline-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
