'use client'

import type { AboutV2Content } from '@/lib/about-v2-data'
import { PrimaryButton } from '@/components/home-v1/PrimaryButton'
import { initialGeneralConfig, useCMSState } from '@/lib/cms-store'
import type { GeneralConfig } from '@/lib/cms-types'

interface AboutStructurePanelProps {
  data: AboutV2Content['companyStructure']
}

const DEFAULT_STRUCTURE_IMAGE = '/images/governance/company-structure-mahadasha.jpg'

export function AboutStructurePanel({ data }: AboutStructurePanelProps) {
  const [cmsConfig, , hydrated] = useCMSState<GeneralConfig>(
    'general_config',
    initialGeneralConfig
  )

  const chartImageSrc =
    hydrated && cmsConfig.companyStructureImage
      ? cmsConfig.companyStructureImage
      : DEFAULT_STRUCTURE_IMAGE
  const isDefaultMahaDashaChart = chartImageSrc === DEFAULT_STRUCTURE_IMAGE

  return (
    <div className="about-panel-stack">
      <div className="about-section-head" data-about-reveal="">
        <div className="section-eyebrow">
          <div className="section-eyebrow-dot" />
          <div className="section-eyebrow-text">{data.eyebrow}</div>
        </div>
        <h2 className="heading-style-2">{data.heading}</h2>
        <p className="about-section-lead">{data.lead}</p>
      </div>

      {/* Official TMT Group & MahaDasha Organizational Structure Chart */}
      <div className="about-org-canvas" data-about-reveal="">
        <figure className="about-org-chart-figure">
          <div className="about-org-chart-scroll">
            <div className="about-org-chart-crop">
              <img
                src={chartImageSrc}
                width={4182}
                height={2480}
                alt={`${data.parentName} — ${data.heading}`}
                className="about-org-chart-img"
                style={isDefaultMahaDashaChart ? undefined : { marginBottom: 0 }}
              />
            </div>
          </div>
        </figure>

        {/* MahaDasha Supervision Note */}
        <div className="about-org-note" data-about-reveal="">
          <h3 className="about-org-note-title">{data.supervisingNoteTitle}</h3>
          <p className="about-org-note-body">{data.supervisingNoteBody}</p>
        </div>
      </div>

      {/* Connected Operating Assets */}
      <div className="about-assets-block">
        <div className="about-section-head" data-about-reveal="">
          <div className="section-eyebrow">
            <div className="section-eyebrow-dot is-green" />
            <div className="section-eyebrow-text is-green">{data.assetsHeading}</div>
          </div>
        </div>

        <div className="about-assets-grid">
          {data.assets.map((asset) => (
            <article key={asset.title} className="about-asset-card" data-about-reveal="">
              <div className="about-asset-media" data-about-clip="">
                <img
                  src={asset.image}
                  loading="lazy"
                  width={1448}
                  height={1086}
                  alt={asset.alt}
                  className="about-asset-img"
                />
              </div>
              <div className="about-asset-body">
                <div>
                  <span className="about-asset-badge">{asset.badge}</span>
                  <h3 className="about-asset-title">{asset.title}</h3>
                  <p className="about-asset-address">{asset.address}</p>
                  <p className="about-asset-summary">{asset.summary}</p>
                </div>
                <div>
                  <PrimaryButton label={asset.ctaLabel} href={asset.href} variant="green" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
