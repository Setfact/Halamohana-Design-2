'use client'

import { useRef } from 'react'
import Link from 'next/link'
import {
  Newspaper,
  FolderKanban,
  Mail,
  Briefcase,
  Image as ImageIcon,
  Settings,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Download,
  Upload,
  MessageCircle,
  AlertTriangle,
} from 'lucide-react'
import {
  useCMSState,
  initialNews,
  initialProjects,
  initialContactUs,
  initialCareers,
  initialApplicants,
  initialMediaImages,
  initialActivityLogs,
  initialGeneralConfig,
  exportCMSBackup,
  importCMSBackup,
  appendActivityLog,
} from '@/lib/cms-store'
import { useToast } from '@/components/admin/toast-context'

export default function AdminDashboardPage() {
  const { showToast } = useToast()
  const importInputRef = useRef<HTMLInputElement>(null)

  const [news] = useCMSState('news', initialNews)
  const [projects] = useCMSState('projects', initialProjects)
  const [contactUs] = useCMSState('contact_us', initialContactUs)
  const [careers] = useCMSState('careers', initialCareers)
  const [applicants] = useCMSState('applicants', initialApplicants)
  const [images] = useCMSState('media_images', initialMediaImages)
  const [logs] = useCMSState('activity_logs', initialActivityLogs)
  const [config] = useCMSState('general_config', initialGeneralConfig)

  const unreadMessages = contactUs.filter((c) => !c.visibility).length
  const activeCareers = careers.filter((c) => c.visibility).length

  const stats = [
    {
      title: 'Published News',
      value: news.length,
      subtitle: `${news.filter((n) => n.visibility).length} live on website`,
      icon: Newspaper,
      href: '/admin/news',
      color: 'text-[#1e7a38]',
      bg: 'bg-[#e8f4eb]',
    },
    {
      title: 'Flagship Properties',
      value: projects.length,
      subtitle: 'FOX Hotel & PekanbaruXchange',
      icon: FolderKanban,
      href: '/admin/projects',
      color: 'text-[#145627]',
      bg: 'bg-[#edf3ea]',
    },
    {
      title: 'Contact Inquiries',
      value: contactUs.length,
      subtitle: unreadMessages > 0 ? `${unreadMessages} unread messages` : 'All caught up',
      icon: Mail,
      href: '/admin/contact-us',
      color: 'text-[#d92d52]',
      bg: 'bg-[#fdf1f3]',
      badge: unreadMessages > 0 ? `${unreadMessages} Unread` : undefined,
    },
    {
      title: 'Career Vacancies',
      value: activeCareers,
      subtitle: `${applicants.length} logged applicants`,
      icon: Briefcase,
      href: '/admin/career',
      color: 'text-[#1e7a38]',
      bg: 'bg-[#e8f4eb]',
    },
    {
      title: 'Media Assets',
      value: images.length,
      subtitle: 'Images ready for picker',
      icon: ImageIcon,
      href: '/admin/media',
      color: 'text-[#145627]',
      bg: 'bg-[#edf3ea]',
    },
  ]

  const handleExportBackup = () => {
    const payload = exportCMSBackup()
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `halla-mohana-cms-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    appendActivityLog({
      action: 'Exported CMS Backup',
      module: 'Dashboard',
      details: 'Downloaded full JSON snapshot of CMS configuration and content.',
    })
    showToast('CMS backup JSON downloaded successfully.')
  }

  const handleImportBackup = async (file: File | null | undefined) => {
    if (!file) return
    const text = await file.text()
    const res = importCMSBackup(text)
    if (res.ok) {
      showToast(`Restored ${res.count} CMS collections from backup.`)
    } else {
      showToast(res.error || 'Import failed.', 'error')
    }
    if (importInputRef.current) importInputRef.current.value = ''
  }

  return (
    <div className="space-y-7">
      {/* Corporate Welcome Banner */}
      <div className="relative overflow-hidden rounded border border-[#1f3324] bg-gradient-to-r from-[#132217] via-[#17301e] to-[#1e4629] p-7 text-white shadow-sm">
        <div
          className="absolute inset-x-0 top-0 h-1"
          style={{
            background: 'linear-gradient(90deg, #1e7a38 0%, #1e7a38 74%, #d92d52 100%)',
          }}
        />
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9be0ad]">
              <span>PT Halla Mohana</span>
              <span className="text-[#f06b87]">•</span>
              <span>Live-Synced CMS</span>
            </div>
            <h2 className="font-serif text-2xl font-bold leading-tight text-white sm:text-3xl">
              Welcome to PT Halla Mohana CMS
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#d3e4d7] sm:text-sm">
              Kelola berita, galeri, lowongan 2 unit (FOX HARRIS Hotel Pekanbaru &amp; PekanbaruXchange), nomor WhatsApp HRD &amp; Contact Us, serta struktur perusahaan — setiap perubahan langsung tersinkron ke website publik.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Link
                href="/admin/news"
                className="flex items-center gap-1.5 rounded bg-[#1e7a38] px-4 py-2 text-xs font-semibold text-white hover:bg-[#145627] transition-colors"
              >
                <span>Create News Article</span>
                <ArrowUpRight size={14} />
              </Link>
              <Link
                href="/admin/career"
                className="flex items-center gap-1.5 rounded bg-[#d92d52] px-4 py-2 text-xs font-semibold text-white hover:bg-[#b01e3f] transition-colors"
              >
                <span>Manage 2-Unit Careers</span>
                <ArrowUpRight size={14} />
              </Link>
              <Link
                href="/admin/general-config"
                className="flex items-center gap-1.5 rounded border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <Settings size={14} />
                <span>WhatsApp &amp; Config</span>
              </Link>
            </div>
          </div>

          {/* Quick JSON Backup Widget */}
          <div className="flex shrink-0 flex-col gap-2 rounded border border-white/15 bg-black/20 p-4 backdrop-blur-xs sm:min-w-60">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#9be0ad]">
              CMS Backup &amp; Restore
            </span>
            <p className="text-[11px] text-[#cfe0d3]">
              Simpan atau pulihkan seluruh data CMS dalam 1 file JSON.
            </p>
            <div className="mt-1 flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportBackup}
                className="flex flex-1 items-center justify-center gap-1.5 rounded bg-white px-3 py-1.5 text-[11px] font-semibold text-[#132217] hover:bg-[#edf3ea] transition-colors"
              >
                <Download size={13} />
                <span>Export JSON</span>
              </button>
              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                className="flex flex-1 items-center justify-center gap-1.5 rounded border border-white/30 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <Upload size={13} />
                <span>Import</span>
              </button>
              <input
                ref={importInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => handleImportBackup(e.target.files?.[0])}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col justify-between rounded border border-[#dce4da] bg-white p-5 shadow-xs hover:border-[#1e7a38] hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between">
                <div className={`flex h-10 w-10 items-center justify-center rounded ${item.bg} ${item.color}`}>
                  <Icon size={19} />
                </div>
                {item.badge && (
                  <span className="rounded-full bg-[#d92d52] px-2.5 py-0.5 text-[10px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="mt-4">
                <span className="text-2xl font-bold text-[#141c16] group-hover:text-[#1e7a38] transition-colors">
                  {item.value}
                </span>
                <h3 className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#68736a]">
                  {item.title}
                </h3>
                <p className="mt-1 truncate text-[11px] text-[#434d45]">{item.subtitle}</p>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Two Column Section: Config & WhatsApp Routing + Live Activity Logs */}
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
        {/* Left: Live Config & WhatsApp Summary */}
        <div className="rounded border border-[#dce4da] bg-white p-6 shadow-xs">
          <div className="mb-4 flex items-center justify-between border-b border-[#e5ebe3] pb-3">
            <div className="flex items-center gap-2">
              <Settings size={16} className="text-[#1e7a38]" />
              <h3 className="font-serif text-base font-bold text-[#141c16]">Live Configuration</h3>
            </div>
            <Link href="/admin/general-config" className="text-xs font-semibold text-[#1e7a38] hover:text-[#d92d52] hover:underline">
              Edit
            </Link>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="flex items-center justify-between border-b border-[#eef2ec] py-1">
              <span className="text-[#68736a]">Site Status</span>
              {config.status === 'active' ? (
                <span className="inline-flex items-center gap-1 rounded bg-[#e8f4eb] px-2 py-0.5 font-bold text-[#145627]">
                  <CheckCircle2 size={12} />
                  Active
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded bg-[#fdf1f3] px-2 py-0.5 font-bold text-[#b01e3f]">
                  <AlertTriangle size={12} />
                  Maintenance
                </span>
              )}
            </div>

            <div className="border-b border-[#eef2ec] pb-3">
              <span className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#145627]">
                <MessageCircle size={13} />
                <span>WhatsApp Routing</span>
              </span>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[#68736a]">Corporate:</span>
                  <strong className="font-mono text-[#141c16]">{config.whatsappContacts.corporateDisplay}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#68736a]">FOX Hotel (HRD/MICE):</span>
                  <strong className="font-mono text-[#1e7a38]">{config.whatsappContacts.foxHotelDisplay}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#68736a]">PX Mall (HRD/Leasing):</span>
                  <strong className="font-mono text-[#d92d52]">{config.whatsappContacts.pekanbaruXchangeDisplay}</strong>
                </div>
              </div>
            </div>

            <div className="border-b border-[#eef2ec] pb-3">
              <span className="block text-[#68736a]">Jakarta Head Office</span>
              <p className="mt-0.5 truncate font-medium text-[#141c16]">{config.officeInfo.address}</p>
              <p className="mt-0.5 font-mono text-[11px] text-[#68736a]">{config.officeInfo.phone}</p>
            </div>

            <div>
              <span className="block text-[#68736a]">Pekanbaru Site Office</span>
              <p className="mt-0.5 truncate font-medium text-[#141c16]">{config.sideOfficeInfo.address}</p>
              <p className="mt-0.5 font-mono text-[11px] text-[#68736a]">{config.sideOfficeInfo.phone}</p>
            </div>
          </div>
        </div>

        {/* Right: Auto-Recorded Activity Logs */}
        <div className="rounded border border-[#dce4da] bg-white p-6 shadow-xs lg:col-span-2">
          <div className="mb-4 flex items-center justify-between border-b border-[#e5ebe3] pb-3">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-[#1e7a38]" />
              <h3 className="font-serif text-base font-bold text-[#141c16]">
                Recent Audit &amp; Activity Logs
              </h3>
            </div>
            <Link href="/admin/users" className="text-xs font-semibold text-[#1e7a38] hover:text-[#d92d52] hover:underline">
              View All History
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f7f9f5] text-[#434d45]">
                <tr>
                  <th className="px-3 py-2.5 font-semibold">Time</th>
                  <th className="px-3 py-2.5 font-semibold">User</th>
                  <th className="px-3 py-2.5 font-semibold">Action</th>
                  <th className="px-3 py-2.5 font-semibold">Module</th>
                  <th className="px-3 py-2.5 text-center font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef2ec] text-[#141c16]">
                {logs.slice(0, 6).map((log) => (
                  <tr key={log.id} className="hover:bg-[#fafcf9]">
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-[11px] text-[#68736a]">
                      {log.timestamp}
                    </td>
                    <td className="px-3 py-3 font-semibold">{log.userName}</td>
                    <td className="px-3 py-3 text-[#434d45]">{log.action}</td>
                    <td className="px-3 py-3">
                      <span className="rounded bg-[#edf3ea] px-2 py-0.5 text-[11px] font-medium text-[#145627]">
                        {log.module}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-center">
                      <span
                        className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          log.status === 'success'
                            ? 'bg-[#e8f4eb] text-[#145627]'
                            : log.status === 'warning'
                            ? 'bg-amber-50 text-amber-800'
                            : 'bg-[#fdf1f3] text-[#b01e3f]'
                        }`}
                      >
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
