import { Briefcase, HeartHandshake, Sparkles, TrendingUp } from 'lucide-react'
import type { AboutV2Content, HighlightSegment, MissionItem } from '@/lib/about-v2-data'

interface AboutVisionMissionPanelProps {
  data: AboutV2Content['visionMission']
}

function renderSegments(segments: HighlightSegment[]) {
  return segments.map((seg, idx) =>
    seg.accent ? (
      <strong key={idx} className="about-highlight-phrase">
        {seg.text}
      </strong>
    ) : (
      <span key={idx}>{seg.text}</span>
    )
  )
}

function MissionIcon({ type }: { type: MissionItem['icon'] }) {
  switch (type) {
    case 'jobs':
      return <Briefcase size={20} strokeWidth={1.6} aria-hidden="true" />
    case 'growth':
      return <TrendingUp size={20} strokeWidth={1.6} aria-hidden="true" />
    case 'solutions':
      return <Sparkles size={20} strokeWidth={1.6} aria-hidden="true" />
    case 'community':
      return <HeartHandshake size={20} strokeWidth={1.6} aria-hidden="true" />
  }
}

export function AboutVisionMissionPanel({ data }: AboutVisionMissionPanelProps) {
  return (
    <div className="about-panel-stack">
      {/* Photo-Free Editorial Vision Manifesto Card */}
      <div className="about-vision-card" data-about-reveal="">
        <div className="about-vision-head">
          <h2 className="heading-style-2">{data.visionLabel}</h2>
          <div className="about-values-rule" aria-hidden="true" />
        </div>

        <blockquote className="about-vision-quote">
          {renderSegments(data.visionSegments)}
        </blockquote>
      </div>

      {/* 2x2 Architectural Hairline Mission Grid */}
      <div className="about-mission-section">
        <div className="about-section-head" data-about-reveal="">
          <h2 className="heading-style-2">{data.missionHeading}</h2>
        </div>

        <div className="about-mission-grid">
          {data.missions.map((mission) => (
            <article key={mission.id} className="about-mission-card" data-about-reveal="">
              <div className="about-card-top">
                <div className="about-card-icon">
                  <MissionIcon type={mission.icon} />
                </div>
                <span className="about-card-tag">{mission.tag}</span>
              </div>
              <p className="about-mission-text">{renderSegments(mission.segments)}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
