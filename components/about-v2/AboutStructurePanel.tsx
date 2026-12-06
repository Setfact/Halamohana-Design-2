import type { AboutV2Content } from '@/lib/about-v2-data'
import { NEW_ASSETS } from '@/lib/home-v1-data'
import { PrimaryButton } from '@/components/home-v1/PrimaryButton'

interface AboutStructurePanelProps {
  data: AboutV2Content['companyStructure']
}

export function AboutStructurePanel({ data }: AboutStructurePanelProps) {
  const upperRow = data.subsidiaries.filter((item) => item.row === 1)
  const lowerRow = data.subsidiaries.filter((item) => item.row === 2)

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

      {/* Official TMT Group 8-Subsidiary Organizational Architecture */}
      <div className="about-org-canvas">
        <div className="about-org-parent" data-about-reveal="">
          <div className="about-org-parent-sub">{data.parentSubtitle}</div>
          <div className="about-org-parent-name">{data.parentName}</div>
        </div>

        <div className="about-org-trunk" data-about-line="y" aria-hidden="true" />
        <div className="about-org-rail" data-about-line="x" aria-hidden="true" />

        {/* Upper Row: 5 TMT Group Entities */}
        <div className="about-org-row is-upper">
          {upperRow.map((entity) => (
            <div key={entity.name} className="about-org-branch" data-about-reveal="">
              <div className="about-org-stem" aria-hidden="true" />
              <div
                className={`about-org-node${entity.isMahaDasha ? ' is-mahadasha' : ''}`}
                data-accent={entity.accent}
              >
                <div className="about-org-node-name">{entity.name}</div>
                {entity.role ? <span className="about-org-node-role">{entity.role}</span> : null}
              </div>
            </div>
          ))}
        </div>

        {/* Lower Row: 3 TMT Group Entities Featuring PT Halla Mohana */}
        <div className="about-org-trunk" style={{ height: '1.5rem' }} data-about-line="y" aria-hidden="true" />
        <div className="about-org-rail" style={{ width: '58%' }} data-about-line="x" aria-hidden="true" />
        <div className="about-org-row is-lower">
          {lowerRow.map((entity) => (
            <div key={entity.name} className="about-org-branch" data-about-reveal="">
              <div className="about-org-stem" aria-hidden="true" />
              <div
                className={`about-org-node${entity.isHallaMohana ? ' is-halla' : ''}`}
                data-accent={entity.accent}
              >
                {entity.isHallaMohana ? (
                  <img
                    src={NEW_ASSETS.logoColor}
                    loading="lazy"
                    width={120}
                    height={113}
                    alt="PT Halla Mohana"
                    className="about-org-node-logo"
                  />
                ) : null}
                <div className="about-org-node-name">{entity.name}</div>
                {entity.role ? <span className="about-org-node-role">{entity.role}</span> : null}
              </div>
            </div>
          ))}
        </div>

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
