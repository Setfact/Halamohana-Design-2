'use client'

import type { HomeV1Content } from '@/lib/home-v1-data'
import { PrimaryButton } from './PrimaryButton'

interface ProjectsSectionProps {
  data: HomeV1Content['projects']
}

export function ProjectsSection({ data }: ProjectsSectionProps) {
  return (
    <section id="properties" className="section_projects">
      <div className="projects-feature-block">
        <div className="container-main">
          <div className="projects-header">
            <div className="section-header is-center">
              <div className="section-eyebrow">
                <div className="section-eyebrow-dot" />
                <div className="section-eyebrow-text">{data.eyebrow}</div>
              </div>
              <h2 className="heading-style-2">{data.title}</h2>
            </div>
          </div>
        </div>

        <div data-proj-stack="" className="projects-stack">
          {data.items.map((project) => (
            <div key={project.title} data-proj-layer="" className="projects-featured">
              <img
                src={project.bgImage}
                loading="lazy"
                width={1920}
                height={1280}
                alt={project.bgAlt}
                className="projects-featured-image"
              />
              <div className="projects-featured-overlay" />
              <div className="projects-featured-inner">
                <div className="projects-featured-content">
                  <div className="projects-featured-meta-row">
                    <div className="projects-featured-badge">{project.badge}</div>
                    {project.logoSrc && (
                      <img
                        src={project.logoSrc}
                        alt=""
                        aria-hidden="true"
                        width={112}
                        height={34}
                        className="projects-featured-pxlogo"
                      />
                    )}
                  </div>
                  <div className="projects-featured-info">
                    <h3 className="projects-featured-title">{project.title}</h3>
                    <p className="projects-featured-subtitle">{project.subtitle}</p>
                    <div className="projects-featured-tags">
                      {project.tags.map((tag) => (
                        <div key={tag} className="projects-featured-tag">
                          {tag}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="projects-featured-button-block">
                    <PrimaryButton label={project.ctaLabel} href={project.href} variant="white" />
                  </div>
                </div>

                <div className="projects-featured-figure">
                  <img
                    src={project.figureImage}
                    loading="lazy"
                    width={1100}
                    height={720}
                    alt={project.figureAlt}
                    className="projects-featured-figure-image"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
