import type { AboutV2Content } from '@/lib/about-v2-data'
import { NEW_ASSETS } from '@/lib/home-v1-data'
import { PrimaryButton } from '@/components/home-v1/PrimaryButton'

interface AboutOverviewsPanelProps {
  data: AboutV2Content['overviews']
}

export function AboutOverviewsPanel({ data }: AboutOverviewsPanelProps) {
  return (
    <div className="about-panel-stack">
      {/* Header Lead */}
      <div className="about-ov-header" data-about-reveal="">
        <div className="section-eyebrow">
          <div className="section-eyebrow-dot" />
          <div className="section-eyebrow-text">{data.eyebrow}</div>
        </div>
        <h2 className="about-ov-lead">{data.leadHeading}</h2>
      </div>

      {/* Abodia-Inspired Asymmetric 2-Column Overview Grid */}
      <div className="about-overview-grid">
        <div className="about-ov-tall-media" data-about-clip="">
          <img
            src={data.tallImage}
            loading="eager"
            width={1536}
            height={1024}
            alt={data.tallAlt}
            className="about-ov-tall-img"
          />
        </div>

        <div className="about-ov-right">
          <div className="about-ov-stats" data-about-reveal="">
            {data.stats.map((stat) => (
              <div key={stat.label} className="about-ov-stat-item">
                <div className="about-ov-stat-num">
                  <span data-about-counter="" data-target={stat.value}>
                    {stat.value}
                  </span>
                  {stat.suffix ? <span>{stat.suffix}</span> : null}
                </div>
                <div className="about-ov-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="about-ov-bottom">
            <p className="about-ov-caption" data-about-reveal="">
              {data.galleryCaption}
            </p>
            <div className="about-ov-mini-grid">
              {data.miniGallery.map((photo) => (
                <figure key={photo.src} className="about-ov-mini-card">
                  <div className="about-ov-mini-media" data-about-clip="">
                    <img
                      src={photo.src}
                      loading="lazy"
                      width={1448}
                      height={1086}
                      alt={photo.alt}
                      className="about-ov-mini-img"
                    />
                  </div>
                  <figcaption className="about-ov-mini-label">{photo.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Official Corporate Narrative Chapters + Sticky Heritage Card */}
      <div className="about-ov-narrative">
        <aside className="about-ov-heritage-card" data-about-reveal="">
          <img
            src={NEW_ASSETS.logoColor}
            loading="lazy"
            width={165}
            height={156}
            alt="PT Halla Mohana"
            className="about-ov-heritage-logo"
          />
          <div className="section-eyebrow">
            <div className="section-eyebrow-dot is-green" />
            <div className="section-eyebrow-text is-green">{data.heritageLabel}</div>
          </div>
          <h3 className="about-ov-heritage-title">{data.heritageTitle}</h3>
          <p className="about-ov-heritage-note">{data.heritageNote}</p>
          <div>
            <PrimaryButton label={data.ctaLabel} href={data.ctaHref} variant="green" />
          </div>
        </aside>

        <div className="about-ov-chapters">
          {data.chapters.map((chapter) => (
            <article key={chapter.heading} className="about-ov-chapter" data-about-reveal="">
              <div className="about-ov-chapter-kicker">
                <span className="about-ov-chapter-dot" aria-hidden="true" />
                <span>{chapter.kicker}</span>
              </div>
              <div className="about-ov-chapter-body">
                <h3 className="about-ov-chapter-title">{chapter.heading}</h3>
                {chapter.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="about-ov-chapter-text">
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
