'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  Bell,
  Search,
  ExternalLink,
  User,
  Shield,
  Mail,
  Briefcase,
  X,
  Menu,
  ArrowRight,
  ChevronDown,
} from 'lucide-react'
import {
  initialApplicants,
  initialCareers,
  initialContactUs,
  initialGeneralConfig,
  initialNews,
  initialProjects,
  initialUserProfile,
  useActiveCMSRole,
  useCMSState,
} from '@/lib/cms-store'
import type {
  CareerApplicant,
  CareerItem,
  ContactUsItem,
  GeneralConfig,
  NewsItem,
  ProjectItem,
  UserProfile,
} from '@/lib/cms-types'
import { useToast } from './toast-context'

interface AdminHeaderProps {
  onOpenMobileMenu?: () => void
}

const MODULE_SHORTCUTS = [
  { label: 'Dashboard Overview', href: '/admin', type: 'Module' },
  { label: 'General Configuration & WhatsApp', href: '/admin/general-config', type: 'Module' },
  { label: 'User & Role Administration', href: '/admin/users', type: 'Module' },
  { label: 'Page Navigation', href: '/admin/pages', type: 'Module' },
  { label: 'Media Library', href: '/admin/media', type: 'Module' },
  { label: 'Banner Management', href: '/admin/banners', type: 'Module' },
  { label: 'News Management', href: '/admin/news', type: 'Module' },
  { label: 'Corporate Information', href: '/admin/corporate-info', type: 'Module' },
  { label: 'Manage Project', href: '/admin/projects', type: 'Module' },
  { label: 'Contact Us Inquiries', href: '/admin/contact-us', type: 'Module' },
  { label: 'Manage Gallery', href: '/admin/gallery', type: 'Module' },
  { label: 'Manage Career (FOX Hotel & Mall)', href: '/admin/career', type: 'Module' },
]

export default function AdminHeader({ onOpenMobileMenu }: AdminHeaderProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { showToast } = useToast()

  const [profile] = useCMSState<UserProfile>('user_profile', initialUserProfile)
  const [config] = useCMSState<GeneralConfig>('general_config', initialGeneralConfig)
  const [contactUs] = useCMSState<ContactUsItem[]>('contact_us', initialContactUs)
  const [applicants] = useCMSState<CareerApplicant[]>('applicants', initialApplicants)
  const [news] = useCMSState<NewsItem[]>('news', initialNews)
  const [careers] = useCMSState<CareerItem[]>('careers', initialCareers)
  const [projects] = useCMSState<ProjectItem[]>('projects', initialProjects)

  const { roles, activeRoleName, setActiveRoleName } = useActiveCMSRole()

  const [searchQuery, setSearchQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const [showNotif, setShowNotif] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [showRoleMenu, setShowRoleMenu] = useState(false)

  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setShowNotif(false)
        setShowProfileMenu(false)
        setShowRoleMenu(false)
        setSearchFocused(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowNotif(false)
        setShowProfileMenu(false)
        setShowRoleMenu(false)
        setSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const getPageTitle = () => {
    if (pathname === '/admin') return 'Dashboard Overview'
    if (pathname.includes('/general-config')) return 'General Configuration'
    if (pathname.includes('/users')) return 'User & Role Administration'
    if (pathname.includes('/pages')) return 'Page Navigation'
    if (pathname.includes('/media')) return 'Media Library'
    if (pathname.includes('/banners')) return 'Banner Management'
    if (pathname.includes('/news')) return 'News Management'
    if (pathname.includes('/corporate-info')) return 'Corporate Information'
    if (pathname.includes('/projects')) return 'Project Management'
    if (pathname.includes('/contact-us')) return 'Contact Us Inquiries'
    if (pathname.includes('/gallery')) return 'Gallery Management'
    if (pathname.includes('/career')) return 'Career Management'
    return 'CMS Administration'
  }

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    const hits: { label: string; sub: string; href: string }[] = []

    for (const mod of MODULE_SHORTCUTS) {
      if (mod.label.toLowerCase().includes(q)) {
        hits.push({ label: mod.label, sub: 'CMS Module', href: mod.href })
      }
    }
    for (const item of news) {
      if (item.title.toLowerCase().includes(q) || item.url.toLowerCase().includes(q)) {
        hits.push({ label: item.title, sub: 'News Article', href: '/admin/news' })
      }
    }
    for (const job of careers) {
      if (job.title.toLowerCase().includes(q) || job.unit.toLowerCase().includes(q)) {
        hits.push({
          label: job.title,
          sub: job.unit === 'fox-hotel' ? 'Career · FOX Hotel' : 'Career · PekanbaruXchange',
          href: '/admin/career',
        })
      }
    }
    for (const proj of projects) {
      if (proj.title.toLowerCase().includes(q)) {
        hits.push({ label: proj.title, sub: 'Project', href: '/admin/projects' })
      }
    }
    for (const msg of contactUs) {
      if (
        msg.fullName.toLowerCase().includes(q) ||
        (msg.subject || '').toLowerCase().includes(q)
      ) {
        hits.push({ label: `${msg.fullName} — ${msg.subject || 'Inquiry'}`, sub: 'Contact Us', href: '/admin/contact-us' })
      }
    }

    return hits.slice(0, 8)
  }, [searchQuery, news, careers, projects, contactUs])

  const liveNotifications = useMemo(() => {
    const unreadContacts = contactUs
      .filter((c) => !c.visibility)
      .slice(0, 4)
      .map((c) => ({
        id: `notif-msg-${c.id}`,
        title: `Unread inquiry from ${c.fullName}`,
        subtitle: c.subject || c.message,
        time: c.createTime,
        href: '/admin/contact-us',
        kind: 'contact' as const,
      }))

    const pendingApps = applicants
      .filter((a) => a.status === 'Pending')
      .slice(0, 3)
      .map((a) => ({
        id: `notif-app-${a.id}`,
        title: `New applicant: ${a.fullName}`,
        subtitle: a.jobTitle,
        time: a.submittedAt,
        href: '/admin/career',
        kind: 'career' as const,
      }))

    return [...unreadContacts, ...pendingApps]
  }, [contactUs, applicants])

  const unreadCount = liveNotifications.length

  return (
    <header
      ref={headerRef}
      className="relative z-30 flex h-18 items-center justify-between gap-3 border-b border-[#e1e8de] bg-white px-4 shadow-xs lg:px-6"
    >
      {/* Left: Mobile Trigger + Breadcrumb & Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#cdd8c9] bg-[#f7f9f5] text-[#141c16] hover:border-[#1e7a38] lg:hidden"
          aria-label="Open CMS menu"
        >
          <Menu size={17} />
        </button>

        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#1e7a38]">
            <span>Portal</span>
            <span className="text-[#d92d52]">/</span>
            <span className="truncate text-[#68736a]">{getPageTitle()}</span>
          </div>
          <h1 className="truncate font-serif text-lg font-bold leading-tight text-[#141c16] xl:text-xl">
            {getPageTitle()}
          </h1>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex shrink-0 items-center gap-2">
        {/* Functional Quick Search */}
        <div className="relative hidden md:block">
          <Search
            size={14}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#1e7a38]"
          />
          <input
            type="text"
            value={searchQuery}
            onFocus={() => setSearchFocused(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setSearchFocused(true)
            }}
            placeholder="Quick search..."
            className="h-9 w-44 rounded border border-[#cdd8c9] bg-[#f7f9f5] pl-8 pr-7 text-xs text-[#141c16] placeholder-[#68736a] focus:border-[#1e7a38] focus:bg-white focus:outline-none transition-all xl:w-52"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#68736a] hover:text-[#141c16]"
              aria-label="Clear quick search"
            >
              <X size={13} />
            </button>
          )}

          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="absolute right-0 top-11 z-50 w-80 overflow-hidden rounded border border-[#dce4da] bg-white shadow-xl">
              {searchResults.length > 0 ? (
                <div className="divide-y divide-[#eef2ec] max-h-72 overflow-y-auto">
                  {searchResults.map((hit, i) => (
                    <button
                      key={`${hit.href}-${i}`}
                      type="button"
                      onClick={() => {
                        setSearchQuery('')
                        setSearchFocused(false)
                        router.push(hit.href)
                      }}
                      className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left hover:bg-[#f7f9f5] transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#141c16]">{hit.label}</p>
                        <p className="text-[10px] font-medium uppercase tracking-wider text-[#1e7a38]">
                          {hit.sub}
                        </p>
                      </div>
                      <ArrowRight size={13} className="shrink-0 text-[#68736a]" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-xs text-[#68736a]">
                  No matching CMS module or record found.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Simulated Role Switcher */}
        <div className="relative hidden sm:block">
          <button
            type="button"
            onClick={() => {
              setShowRoleMenu((v) => !v)
              setShowNotif(false)
              setShowProfileMenu(false)
            }}
            className="flex h-9 items-center gap-1.5 rounded border border-[#cdd8c9] bg-[#f7f9f5] px-2.5 text-xs font-semibold text-[#145627] hover:border-[#1e7a38] hover:bg-white transition-colors"
            title="Switch simulated CMS role to test permissions"
          >
            <Shield size={13} className="shrink-0 text-[#1e7a38]" />
            <span className="max-w-40 truncate whitespace-nowrap">{activeRoleName}</span>
            <ChevronDown size={13} className="shrink-0 text-[#68736a]" />
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 top-11 z-50 w-60 rounded border border-[#dce4da] bg-white p-1.5 shadow-xl">
              <div className="border-b border-[#eef2ec] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#68736a]">
                Simulasi Role Akses
              </div>
              {roles.map((r) => {
                const isSelected = r.name === activeRoleName
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      setActiveRoleName(r.name)
                      setShowRoleMenu(false)
                      showToast(`Active CMS role switched to ${r.name}`, 'info')
                    }}
                    className={`mt-0.5 flex w-full flex-col rounded px-2.5 py-2 text-left transition-colors ${
                      isSelected
                        ? 'bg-[#e8f4eb] text-[#145627]'
                        : 'text-[#141c16] hover:bg-[#f7f9f5]'
                    }`}
                  >
                    <span className="text-xs font-semibold">{r.name}</span>
                    <span className="line-clamp-1 text-[10px] text-[#68736a]">
                      {r.description}
                    </span>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Site Status Pill */}
        <div
          className={`hidden xl:flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
            config.status === 'active'
              ? 'border-[#c5decb] bg-[#f4fbf6] text-[#145627]'
              : 'border-[#f4c7d0] bg-[#fdf1f3] text-[#b01e3f]'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              config.status === 'active' ? 'bg-[#1e7a38]' : 'bg-[#d92d52]'
            }`}
          />
          <span>{config.status === 'active' ? 'Live Sync' : 'Maintenance'}</span>
        </div>

        {/* Preview Public Site */}
        <Link
          href="/"
          target="_blank"
          className="flex h-9 items-center gap-1.5 rounded border border-[#1e7a38] bg-white px-3 text-xs font-semibold text-[#1e7a38] hover:bg-[#1e7a38] hover:text-white transition-all"
        >
          <ExternalLink size={13} />
          <span className="hidden sm:inline">Website</span>
        </Link>

        {/* Live Notifications Popover */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotif((v) => !v)
              setShowProfileMenu(false)
              setShowRoleMenu(false)
            }}
            className="relative flex h-9 w-9 items-center justify-center rounded border border-[#cdd8c9] bg-white text-[#141c16] hover:border-[#1e7a38] hover:text-[#1e7a38] transition-colors"
            title="Live Notifications"
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d92d52] px-1 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotif && (
            <div className="absolute right-0 top-11 z-50 w-80 rounded border border-[#dce4da] bg-white p-3 shadow-xl">
              <div className="mb-2 flex items-center justify-between border-b border-[#eef2ec] pb-2">
                <span className="font-serif text-sm font-bold text-[#141c16]">
                  Live Activity Alerts ({unreadCount})
                </span>
                <button
                  type="button"
                  onClick={() => setShowNotif(false)}
                  className="text-[#68736a] hover:text-[#141c16]"
                >
                  <X size={14} />
                </button>
              </div>
              {liveNotifications.length > 0 ? (
                <div className="max-h-64 space-y-1.5 overflow-y-auto">
                  {liveNotifications.map((n) => (
                    <Link
                      key={n.id}
                      href={n.href}
                      onClick={() => setShowNotif(false)}
                      className="flex items-start gap-2.5 rounded border-l-2 border-[#d92d52] bg-[#fafcf9] p-2.5 text-xs hover:bg-[#eff6f0] transition-colors"
                    >
                      {n.kind === 'contact' ? (
                        <Mail size={14} className="mt-0.5 shrink-0 text-[#d92d52]" />
                      ) : (
                        <Briefcase size={14} className="mt-0.5 shrink-0 text-[#1e7a38]" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-[#141c16]">{n.title}</p>
                        <p className="truncate text-[11px] text-[#434d45]">{n.subtitle}</p>
                        <span className="text-[10px] text-[#68736a]">{n.time}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="py-6 text-center text-xs text-[#68736a]">
                  All inquiries and applications are reviewed.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Synced Profile Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowProfileMenu((v) => !v)
              setShowNotif(false)
              setShowRoleMenu(false)
            }}
            className="flex items-center gap-2 rounded border border-[#cdd8c9] bg-white p-1 pr-2.5 text-left hover:border-[#1e7a38] transition-colors"
          >
            <img
              src={profile.avatar}
              alt={profile.fullName}
              className="h-7 w-7 rounded-full border border-[#d6e0d4] object-cover"
            />
            <div className="hidden flex-col lg:flex">
              <span className="text-xs font-semibold leading-tight text-[#141c16]">
                {profile.fullName}
              </span>
              <span className="text-[10px] font-medium text-[#1e7a38]">
                {activeRoleName}
              </span>
            </div>
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 top-11 z-50 w-56 rounded border border-[#dce4da] bg-white p-2 shadow-xl">
              <div className="mb-2 border-b border-[#eef2ec] px-2 pb-2">
                <p className="text-xs font-bold text-[#141c16]">{profile.fullName}</p>
                <p className="truncate text-[11px] text-[#68736a]">{profile.email}</p>
              </div>
              <Link
                href="/admin/users"
                onClick={() => setShowProfileMenu(false)}
                className="flex items-center gap-2 rounded px-2 py-1.5 text-xs text-[#141c16] hover:bg-[#f7f9f5] hover:text-[#1e7a38]"
              >
                <User size={14} />
                <span>My Profile & Settings</span>
              </Link>
              <Link
                href="/admin/general-config"
                onClick={() => setShowProfileMenu(false)}
                className="flex items-center gap-2 rounded px-2 py-1.5 text-xs text-[#141c16] hover:bg-[#f7f9f5] hover:text-[#1e7a38]"
              >
                <Shield size={14} />
                <span>General Config & Backup</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
