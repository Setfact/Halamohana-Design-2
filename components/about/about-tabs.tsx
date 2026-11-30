"use client"

import "./company-structure.css"
import { useState, useEffect, useRef } from "react"

/* ─── Tab definitions ─── */
const TABS = ["Overviews", "Vision & Mission", "Core Values & Leadership Traits", "Company Structure", "Code of Ethics"] as const
type Tab = (typeof TABS)[number]

// Corporate information is based on the five published sections at hallamohana.co.id/corporate-info/.
const heading = "mb-5 font-serif text-3xl font-semibold text-[#2A2E1F]"
const paragraph = "text-base leading-8 text-[#5A6040]"
const card = "rounded-sm border border-[#dde0cc] bg-white p-6 md:p-8"

function Overviews() {
  return (
    <article className="max-w-3xl space-y-5">
      <h2 className={heading}>Halla Mohana Overview</h2>
      <p className={paragraph}>PT Halla Mohana develops hotels and shopping centres across Indonesia. Its hospitality services give business travellers, families and city residents convenient places to stay, shop and dine.</p>
      <p className={paragraph}>Halla Mohana belongs to MahaDasha (PT Mahadana Dasha Utama), which manages a diversified portfolio for the TMT Group. MahaDasha’s professionals help its subsidiaries improve earnings, grow sustainably and find new opportunities while balancing the group’s businesses and increasing value for shareholders.</p>
      <p className={paragraph}>MahaDasha’s portfolio spans heavy-duty truck dealerships, heavy equipment leasing, tyre services, information technology and property. Its expansion into consumer retail and hospitality includes Halla Mohana’s work to meet the needs of business travellers and urban communities.</p>
      <p className={paragraph}>With the group’s support, Halla Mohana aims to contribute to Indonesia’s infrastructure by developing new concepts for its properties and combining product innovation with hospitality services.</p>
    </article>
  )
}

const missions = [
  "Create meaningful, challenging jobs for as many Indonesians as possible.",
  "Grow profitably over the long term and maximise value for shareholders.",
  "Improve customer satisfaction through solutions that offer additional value.",
  "Participate actively in local communities as a responsible corporate citizen.",
]

function VisionMission() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <section className={card}>
        <h2 className={heading}>Vision</h2>
        <p className={paragraph}>Create innovative hospitality products and services that generate a positive return for shareholders.</p>
      </section>
      <section className={card}>
        <h2 className={heading}>Mission</h2>
        <ol className={`list-decimal space-y-3 pl-5 ${paragraph}`}>
          {missions.map(mission => <li key={mission}>{mission}</li>)}
        </ol>
      </section>
    </div>
  )
}

const culture = [
  { title: "Core Values", items: [
    ["Integrity", "Act honestly and fairly, holding every activity to high moral and ethical standards."],
    ["Continuous Development", "Keep investing in the development of employees and the company."],
    ["Excellence", "Aim for the highest standard in the results we deliver."],
    ["Proactive", "Seek out and adopt better methods to improve the business."],
    ["Accountability", "Answer to stakeholders for our choices and actions."],
    ["Teamwork", "Build trust across cultures, respect colleagues and communicate clearly to reach shared goals."],
  ] },
  { title: "Leadership Traits", items: [
    ["Competent", "Exercise sound judgement when making decisions."],
    ["Visionary", "Set clear goals, build shared ownership of the vision and let company values guide priorities."],
    ["Inspiring", "Lead with confidence and perseverance, communicate clearly and help others achieve more."],
    ["Self-Actualizing", "Develop your abilities and seek new challenges."],
    ["Honest & Humble", "Earn trust through sincerity, modesty, reliability and candour."],
  ] },
]

function CoreValues() {
  return (
    <div className="space-y-10">
      {culture.map(({ title, items }) => (
        <section key={title}>
          <h2 className={heading}>{title}</h2>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map(([name, description]) => (
              <div className={card} key={name}>
                <dt className="mb-2 font-serif text-xl font-semibold text-[#2A2E1F]">{name}</dt>
                <dd className={paragraph}>{description}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  )
}

const companies = [
  { name: "PT Trakindo Utama", logo: "/images/group-logos/trakindo.webp" },
  { name: "PT Mahadana Dasha Utama", logo: "/images/group-logos/mahadasha.webp" },
  { name: "PT ABM Investama Tbk.", logo: "/images/group-logos/abm.svg" },
  { name: "PT Chandra Sakti Utama Leasing", logo: "/images/group-logos/csul.png" },
  { name: "PT Radana Bhaskara Finance Tbk." },
  { name: "PT Halla Mohana", logo: "/images/logo/logo.png" },
  { name: "PT Pastika Nirmala" },
  { name: "PT Karya Kharisma Mandiri" },
]

function CompanyStructure() {
  return (
    <section>
      <h2 className={heading}>Company Structure</h2>
      <p className={paragraph}>Halla Mohana develops hospitality and commercial retail properties within MahaDasha, part of the TMT Group.</p>
      <details className="group mt-8 border-y border-[#cdd1bd]">
        <summary className="relative flex cursor-pointer list-none flex-wrap items-center justify-between gap-4 py-6 lg:justify-center">
          <img className="h-11 w-20 object-contain" src="/images/group-logos/tmt.svg" alt="" />
          <span><span className="block text-xs uppercase tracking-widest text-[#5A6040]">Parent group</span><strong>PT Tiara Marga Trakindo</strong></span>
          <span className="text-sm font-medium text-[#596a2a] lg:absolute lg:right-0"><span className="group-open:hidden">View structure ▾</span><span className="hidden group-open:inline">Close structure ▴</span></span>
        </summary>
        <ul aria-label="TMT group companies" className="org-chart">
          {companies.map(({ name, logo }, i) => (
            <li className={`org-company ${i >= 5 ? "org-lower" : ""} ${name === "PT Halla Mohana" ? "org-focus" : ""}`} key={name}>
              {logo && <img className="h-9 max-w-full object-contain object-left" src={logo} alt="" loading="lazy" />}
              <strong>{name}</strong>
              {name === "PT Halla Mohana" && <span className="text-xs">Hospitality &amp; Commercial Retail Property</span>}
            </li>
          ))}
        </ul>
      </details>
    </section>
  )
}

function CodeOfEthics() {
  return (
    <article className="max-w-3xl space-y-5">
      <h2 className={heading}>Code of Business Conduct &amp; Ethics</h2>
      <p className={paragraph}>Halla Mohana commits to fair, impartial and ethical business practices. Its decisions must reflect the company’s values and code of conduct and comply with all applicable laws and regulations.</p>
      <p className={paragraph}>Integrity guides how employees work with one another, customers, suppliers and communities. Employees must avoid behaviour that could call the company’s honesty, impartiality or reputation into question.</p>
    </article>
  )
}

/* ─── Main component ─── */
export default function AboutTabs() {
  const [activeTab, setActiveTab] = useState<Tab>("Overviews")
  const [contentVisible, setContentVisible] = useState(true)
  const ref = useRef<HTMLDivElement>(null)
  const [sectionVisible, setSectionVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setSectionVisible(true) },
      { threshold: 0.05 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  function switchTab(tab: Tab) {
    if (tab === activeTab) return
    setContentVisible(false)
    setTimeout(() => {
      setActiveTab(tab)
      setContentVisible(true)
    }, 200)
  }

  return (
    <section
      ref={ref}
      id="corporate-info"
      className="w-full bg-[#F8F9F4]"
      aria-label="Corporate Info tabs"
    >
      {/* Tab bar */}
      <div
        className="border-b border-[#dde0cc] bg-white sticky top-[68px] z-30"
        style={{
          opacity: sectionVisible ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-12">
          <nav
            role="tablist"
            aria-label="Corporate Info sections"
            className="flex items-center gap-0 overflow-x-auto scrollbar-hide"
          >
            {TABS.map((tab) => {
              const isActive = tab === activeTab
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`tabpanel-${tab}`}
                  id={`tab-${tab}`}
                  onClick={() => switchTab(tab)}
                  className="relative shrink-0 px-5 py-5 font-sans text-sm font-medium tracking-wide transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A8C3C]"
                  style={{
                    color: isActive ? "#7A8C3C" : "#5A6040",
                  }}
                >
                  {tab}
                  {/* Active underline */}
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-t-sm bg-[#7A8C3C] transition-opacity duration-200"
                    style={{ opacity: isActive ? 1 : 0 }}
                    aria-hidden="true"
                  />
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Tab content */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div
          role="tabpanel"
          id={`tabpanel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
          style={{
            opacity: contentVisible ? 1 : 0,
            transform: contentVisible ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 0.25s ease, transform 0.25s ease",
          }}
        >
          {activeTab === "Overviews" && <Overviews />}
          {activeTab === "Vision & Mission" && <VisionMission />}
          {activeTab === "Core Values & Leadership Traits" && <CoreValues />}
          {activeTab === "Company Structure" && <CompanyStructure />}
          {activeTab === "Code of Ethics" && <CodeOfEthics />}
        </div>
      </div>
    </section>
  )
}
