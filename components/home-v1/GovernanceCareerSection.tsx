import { NEW_ASSETS, type HomeV1Content } from '@/lib/home-v1-data'
import { PrimaryButton } from './PrimaryButton'

interface GovernanceCareerSectionProps {
  data: HomeV1Content['governanceCareer']
}

export function CareerSplitSection({ data }: GovernanceCareerSectionProps) {
  return (
    <section id="career" className="section_career">
      <div className="container-main">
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
      </div>
    </section>
  )
}

export function WbsBannerSection({ data }: GovernanceCareerSectionProps) {
  return (
    <section id="governance" className="section_wbs">
      <div className="container-main">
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
    </section>
  )
}
