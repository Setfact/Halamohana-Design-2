import type { HomeV1Content } from '@/lib/home-v1-data'
import { PrimaryButton } from './PrimaryButton'

interface AboutSectionProps {
  data: HomeV1Content['about']
}

export function AboutSection({ data }: AboutSectionProps) {
  return (
    <section id="about" className="section_about">
      <div className="about-ambient" aria-hidden="true">
        <svg className="about-ambient-arcs" viewBox="0 0 1440 520" fill="none" preserveAspectRatio="none">
          <path d="M-120 390C240 95 660 30 1120 118C1285 150 1420 205 1560 270" stroke="currentColor" strokeWidth="1" />
          <path d="M-120 426C260 130 680 65 1140 154C1300 185 1435 240 1560 306" stroke="currentColor" strokeWidth="1" />
          <path d="M-120 462C280 166 700 100 1160 190C1315 220 1450 276 1560 342" stroke="currentColor" strokeWidth="1" />
          <path d="M-120 498C300 202 720 136 1180 226C1330 256 1465 312 1560 378" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="container-main">
        <div className="about-minimal">
          <div className="about-eyebrow">{data.eyebrow}</div>
          <h2 className="about-title">{data.title}</h2>
          <p className="about-desc">{data.heritageText}</p>
          <div className="about-header-cta">
            <PrimaryButton label={data.ctaLabel} href={data.ctaHref} variant="green" />
          </div>
        </div>
      </div>
    </section>
  )
}
