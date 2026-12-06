import { NEW_ASSETS, type HomeV1Content } from '@/lib/home-v1-data'
import { PrimaryButton } from './PrimaryButton'

interface AboutSectionProps {
  data: HomeV1Content['about']
}

export function AboutSection({ data }: AboutSectionProps) {
  return (
    <section id="about" className="section_about">
      <div className="container-main">
        <div className="about-wrapper">
          <div className="about-top">
            <div className="about-header">
              <div className="section-header is-center">
                <div className="section-eyebrow">
                  <div className="section-eyebrow-dot" />
                  <div className="section-eyebrow-text">{data.eyebrow}</div>
                </div>
                <h2 className="about-title">{data.title}</h2>
                <div className="about-header-cta">
                  <PrimaryButton label={data.ctaLabel} href={data.ctaHref} variant="green" />
                </div>
              </div>
            </div>

            <div className="about-bento">
              {/* Left Tall Deep HM Green Corporate Heritage Pillar */}
              <div className="about-award-card">
                <div className="about-heritage-top">
                  <img
                    src={NEW_ASSETS.logoDarkBg}
                    loading="lazy"
                    width={210}
                    height={198}
                    alt="PT Halla Mohana"
                    className="about-heritage-logo"
                  />
                  <div className="about-heritage-tags">
                    {data.heritageTags.map((tag) => (
                      <span key={tag} className="about-heritage-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="about-award-content">
                  <div className="about-award-title">{data.heritageBadgeTitle}</div>
                  <p className="about-award-text">{data.heritageText}</p>
                </div>
              </div>

              {/* Right Column: Wide Architectural Photo + 3 Equal Pure-White Stat Cards */}
              <div className="about-bento-right">
                <div className="about-bento-media">
                  <img
                    src={NEW_ASSETS.hotelLobby}
                    loading="lazy"
                    width={1536}
                    height={1024}
                    alt={data.rightAlt}
                    className="about-image"
                  />
                </div>

                <div className="about-stats">
                  {data.stats.map((stat) => (
                    <div key={stat.text} className="about-stat-card">
                      <div className="about-stat-number">
                        <span data-counter-number="">{stat.value}</span>
                        {stat.suffix && <span className="about-stat-suffix">{stat.suffix}</span>}
                      </div>
                      <p className="about-stat-text">{stat.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="about-logos">
            <div className="about-logos-header">
              <div className="about-logos-line" />
              <div className="about-logos-title">{data.ecosystemHeading}</div>
              <div className="about-logos-line" />
            </div>

            <div data-marquee="45" className="about-logos-row is-home-marquee">
              <div data-marquee-track="" className="marquee-track">
                {[0, 1, 2].map((repeatIdx) =>
                  data.ecosystemBrands.map((brand) => (
                    <span
                      key={`${repeatIdx}-${brand}`}
                      aria-hidden={repeatIdx > 0 ? true : undefined}
                      className="ecosystem-word"
                    >
                      <span>{brand}</span>
                      <span className="ecosystem-sep" aria-hidden="true" />
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
