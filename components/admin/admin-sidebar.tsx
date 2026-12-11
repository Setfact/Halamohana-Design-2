'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Settings,
  Users,
  Layers,
  Image as ImageIcon,
  Sliders,
  Newspaper,
  Building2,
  FolderKanban,
  Mail,
  Camera,
  Briefcase,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Lock,
  X,
} from 'lucide-react'
import {
  initialContactUs,
  useActiveCMSRole,
  useCMSState,
} from '@/lib/cms-store'
import type { CMSModuleName, ContactUsItem } from '@/lib/cms-types'

interface NavItem {
  title: string
  href: string
  icon: typeof LayoutDashboard
  module?: CMSModuleName
  badge?: string
  isUnreadBadge?: boolean
}

const navItems: NavItem[] = [
  { title: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { title: 'General Config', href: '/admin/general-config', icon: Settings, module: 'General Config' },
  { title: 'User & Roles', href: '/admin/users', icon: Users, module: 'User Management' },
  { title: 'Page Navigation', href: '/admin/pages', icon: Layers, module: 'Page Navigation' },
  { title: 'Media Library', href: '/admin/media', icon: ImageIcon, module: 'Media Library' },
  { title: 'Banners', href: '/admin/banners', icon: Sliders, module: 'Banners' },
  { title: 'News', href: '/admin/news', icon: Newspaper, module: 'News & Media' },
  { title: 'Corporate Info', href: '/admin/corporate-info', icon: Building2, module: 'Corporate Info' },
  { title: 'Manage Project', href: '/admin/projects', icon: FolderKanban, module: 'Manage Project' },
  { title: 'Contact Us', href: '/admin/contact-us', icon: Mail, module: 'Contact Inquiries', isUnreadBadge: true },
  { title: 'Manage Gallery', href: '/admin/gallery', icon: Camera, module: 'Gallery' },
  { title: 'Manage Career', href: '/admin/career', icon: Briefcase, module: 'Careers' },
]

interface AdminSidebarProps {
  mobileOpen?: boolean
  onCloseMobile?: () => void
}

export default function AdminSidebar({
  mobileOpen = false,
  onCloseMobile,
}: AdminSidebarProps) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const [contactUs] = useCMSState<ContactUsItem[]>('contact_us', initialContactUs)
  const { activeRoleName, getPermission } = useActiveCMSRole()

  const unreadMessages = contactUs.filter((c) => !c.visibility).length

  const sidebarContent = (isMobileDrawer: boolean) => {
    const isCompact = !isMobileDrawer && collapsed
    return (
      <aside
        className={`relative flex h-full flex-col border-r border-[#1f3324] bg-[#132217] text-[#edf3ea] transition-all duration-300 ease-in-out shrink-0 ${
          isCompact ? 'w-20' : 'w-68'
        }`}
      >
        {/* Top Coral-Green Signature Hairline */}
        <div
          className="h-1 w-full shrink-0"
          style={{
            background: 'linear-gradient(90deg, #1e7a38 0%, #1e7a38 72%, #d92d52 100%)',
          }}
        />

        {/* Brand Header */}
        <div className="flex h-18 items-center justify-between border-b border-[#1f3324] px-4">
          <Link
            href="/admin"
            onClick={onCloseMobile}
            className="flex items-center gap-3 overflow-hidden"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-white p-1.5 shadow-xs">
              <img
                src="/images/logo/logo.png"
                alt="PT Halla Mohana"
                className="h-full w-full object-contain"
              />
            </div>
            {!isCompact && (
              <div className="flex flex-col">
                <span className="font-serif text-base font-semibold tracking-wide text-white leading-tight">
                  Halla Mohana
                </span>
                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8fd1a1]">
                  CMS Portal
                </span>
              </div>
            )}
          </Link>

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              className="flex h-8 w-8 items-center justify-center rounded border border-[#2a4230] text-[#b4c6b8] hover:border-[#d92d52] hover:text-white"
              aria-label="Close navigation menu"
            >
              <X size={15} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              className="flex h-7 w-7 items-center justify-center rounded border border-[#2a4230] text-[#9eb5a3] hover:border-[#1e7a38] hover:text-white transition-colors"
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
            </button>
          )}
        </div>

        {/* Navigation List */}
        <div className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {!isCompact && (
            <div className="px-2.5 pb-2 text-[10px] font-semibold uppercase tracking-widest text-[#7fb58e]">
              Content Modules
            </div>
          )}

          {navItems.map((item) => {
            const Icon = item.icon
            const isActive =
              pathname === item.href ||
              (item.href !== '/admin' && pathname.startsWith(item.href))
            const perm = item.module ? getPermission(item.module) : null
            const isRestricted = perm ? !perm.canView : false

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`group flex items-center gap-3 rounded px-3 py-2.5 text-[13px] font-medium transition-all ${
                  isActive
                    ? 'bg-[#1e7a38] text-white shadow-xs'
                    : isRestricted
                    ? 'text-[#7b9281] opacity-65 hover:bg-[#1b2f21]'
                    : 'text-[#cde0d1] hover:bg-[#1c3122] hover:text-white'
                }`}
                title={isCompact ? item.title : undefined}
              >
                <Icon
                  size={17}
                  className={`shrink-0 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#89ab91] group-hover:text-white'
                  }`}
                />
                {!isCompact && (
                  <span className="flex-1 truncate">{item.title}</span>
                )}
                {!isCompact && isRestricted && (
                  <Lock size={12} className="shrink-0 text-[#d92d52]" />
                )}
                {!isCompact && item.isUnreadBadge && unreadMessages > 0 && (
                  <span className="rounded-full bg-[#d92d52] px-2 py-0.5 text-[10px] font-bold text-white">
                    {unreadMessages}
                  </span>
                )}
              </Link>
            )
          })}
        </div>

        {/* Footer */}
        <div className="space-y-2 border-t border-[#1f3324] p-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 rounded border border-[#2a4230] bg-[#192c1e] px-3 py-2 text-xs font-medium text-[#d5e4d9] hover:border-[#1e7a38] hover:bg-[#1e7a38] hover:text-white transition-all"
          >
            <ExternalLink size={14} className="shrink-0 text-[#8fd1a1]" />
            {!isCompact && <span>Preview Public Site</span>}
          </Link>

          {!isCompact && (
            <div className="flex items-center justify-between px-1 pt-1 text-[11px] text-[#8ba692]">
              <span className="flex items-center gap-1.5 truncate">
                <ShieldCheck size={13} className="shrink-0 text-[#1e7a38]" />
                <span className="truncate">{activeRoleName}</span>
              </span>
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#1e7a38]" title="Live Sync Active" />
            </div>
          )}
        </div>
      </aside>
    )
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden h-full lg:block">{sidebarContent(false)}</div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#132217]/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{sidebarContent(true)}</div>
        </div>
      )}
    </>
  )
}
