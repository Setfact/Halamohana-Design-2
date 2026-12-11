'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Save,
  RotateCcw,
  Building,
  Mail,
  Shield,
  Layers,
  MessageCircle,
  GitBranch,
  Download,
  Upload,
} from 'lucide-react'
import {
  useCMSState,
  initialGeneralConfig,
  appendActivityLog,
  exportCMSBackup,
  importCMSBackup,
  resetAllCMSData,
  useModulePermission,
} from '@/lib/cms-store'
import type { GeneralConfig } from '@/lib/cms-types'
import { useToast } from '@/components/admin/toast-context'
import ConfirmDialog from '@/components/admin/confirm-dialog'
import MediaPickerField from '@/components/admin/media-picker-field'
import { NoViewAccessState, ReadOnlyNotice } from '@/components/admin/permission-banner'

function sanitizeDigits(raw: string): string {
  return raw.replace(/\D/g, '')
}

export default function GeneralConfigPage() {
  const perm = useModulePermission('General Config')
  const { showToast } = useToast()

  const [config, setConfig, hydrated] = useCMSState<GeneralConfig>(
    'general_config',
    initialGeneralConfig
  )
  const [formState, setFormState] = useState<GeneralConfig>(initialGeneralConfig)
  const [newIpInput, setNewIpInput] = useState('')
  const [confirmResetOpen, setConfirmResetOpen] = useState(false)
  const [confirmFactoryResetOpen, setConfirmFactoryResetOpen] = useState(false)
  const importRef = useRef<HTMLInputElement>(null)

  // Fix hydration bug: synchronize formState once localStorage hydrates or updates
  useEffect(() => {
    if (hydrated) {
      setFormState(config)
    }
  }, [hydrated, config])

  if (!perm.canView) {
    return <NoViewAccessState moduleName="General Config" />
  }

  const readOnly = !perm.canEdit

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (readOnly) return

    const normalized: GeneralConfig = {
      ...formState,
      whatsappContacts: {
        ...formState.whatsappContacts,
        corporate: sanitizeDigits(
          formState.whatsappContacts.corporate || formState.whatsappContacts.corporateDisplay
        ),
        foxHotel: sanitizeDigits(
          formState.whatsappContacts.foxHotel || formState.whatsappContacts.foxHotelDisplay
        ),
        pekanbaruXchange: sanitizeDigits(
          formState.whatsappContacts.pekanbaruXchange ||
            formState.whatsappContacts.pekanbaruXchangeDisplay
        ),
      },
    }

    setConfig(normalized)
    appendActivityLog({
      action: 'Updated General Configuration',
      module: 'General Config',
      details: `Saved branding, office info, WhatsApp contacts, and status (${normalized.status}).`,
    })
    showToast('General configuration saved and synced live to the public website!')
  }

  const handleResetConfig = () => {
    setFormState(initialGeneralConfig)
    setConfig(initialGeneralConfig)
    appendActivityLog({
      action: 'Reset General Configuration',
      module: 'General Config',
      status: 'warning',
      details: 'Restored General Config parameters to defaults.',
    })
    setConfirmResetOpen(false)
    showToast('General configuration reset to default.', 'info')
  }

  const handleFactoryReset = () => {
    resetAllCMSData()
    setFormState(initialGeneralConfig)
    setConfirmFactoryResetOpen(false)
    showToast('All CMS modules restored to clean factory defaults.', 'info')
  }

  const handleExport = () => {
    const payload = exportCMSBackup()
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `halla-mohana-cms-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Backup JSON downloaded.')
  }

  const handleImport = async (file: File | null | undefined) => {
    if (!file) return
    const res = importCMSBackup(await file.text())
    if (res.ok) {
      showToast(`Imported ${res.count} CMS collections successfully.`)
    } else {
      showToast(res.error || 'Import failed.', 'error')
    }
    if (importRef.current) importRef.current.value = ''
  }

  const handleAddIp = () => {
    const trimmed = newIpInput.trim()
    if (trimmed && !formState.allowedIps.includes(trimmed)) {
      setFormState({
        ...formState,
        allowedIps: [...formState.allowedIps, trimmed],
      })
      setNewIpInput('')
    }
  }

  const handleRemoveIp = (ip: string) => {
    setFormState({
      ...formState,
      allowedIps: formState.allowedIps.filter((item) => item !== ip),
    })
  }

  return (
    <form onSubmit={handleSave} className="space-y-7">
      <ReadOnlyNotice perm={perm} />

      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#141c16]">General Configuration</h2>
          <p className="mt-1 text-xs text-[#68736a]">
            Perubahan di sini langsung tersinkron ke Navbar, Footer, Career WhatsApp HRD, Contact Us, dan bagan Company Structure publik.
          </p>
        </div>

        {!readOnly && (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              className="flex h-9 items-center gap-1.5 rounded border border-[#cdd8c9] bg-white px-3 text-xs font-semibold text-[#434d45] hover:bg-[#eef3ec] transition-colors"
            >
              <RotateCcw size={14} />
              <span>Reset Config</span>
            </button>
            <button
              type="submit"
              className="flex h-9 items-center gap-1.5 rounded bg-[#1e7a38] px-4 text-xs font-semibold text-white shadow-xs hover:bg-[#145627] transition-colors"
            >
              <Save size={14} />
              <span>Save Changes</span>
            </button>
          </div>
        )}
      </div>

      {/* 1. Core Identity & Status */}
      <div className="space-y-6 rounded border border-[#dce4da] bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2 border-b border-[#e5ebe3] pb-3">
          <Layers size={17} className="text-[#1e7a38]" />
          <h3 className="font-serif text-base font-bold text-[#141c16]">
            1. Core Identity &amp; Site Status
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Website Status
            </label>
            <div className="flex flex-wrap gap-4">
              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#141c16]">
                <input
                  type="radio"
                  name="status"
                  disabled={readOnly}
                  checked={formState.status === 'active'}
                  onChange={() => setFormState({ ...formState, status: 'active' })}
                  className="accent-[#1e7a38]"
                />
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#1e7a38]" />
                  Active (Live to Public)
                </span>
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#141c16]">
                <input
                  type="radio"
                  name="status"
                  disabled={readOnly}
                  checked={formState.status === 'maintenance'}
                  onChange={() => setFormState({ ...formState, status: 'maintenance' })}
                  className="accent-[#d92d52]"
                />
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#d92d52]" />
                  Maintenance Notice Banner
                </span>
              </label>
            </div>
            {formState.status === 'maintenance' && (
              <input
                type="text"
                disabled={readOnly}
                value={formState.maintenanceMessage}
                onChange={(e) =>
                  setFormState({ ...formState, maintenanceMessage: e.target.value })
                }
                className="h-9 w-full rounded border border-[#f4c7d0] bg-[#fdf1f3] px-3 text-xs text-[#9b1b37] focus:border-[#d92d52] focus:outline-none"
                placeholder="Maintenance notice message shown on public navbar..."
              />
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Footer Copyright Text
            </label>
            <input
              type="text"
              disabled={readOnly}
              value={formState.copyright}
              onChange={(e) => setFormState({ ...formState, copyright: e.target.value })}
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none disabled:opacity-60"
            />
          </div>

          <MediaPickerField
            label="Header Logo"
            value={formState.logo}
            onChange={(url) => setFormState({ ...formState, logo: url })}
            helperText="Displayed in the public website top navigation bar."
            disabled={readOnly}
          />

          <MediaPickerField
            label="Footer Logo"
            value={formState.footerLogo}
            onChange={(url) => setFormState({ ...formState, footerLogo: url })}
            helperText="Displayed on the minimalist white corporate footer."
            disabled={readOnly}
          />
        </div>
      </div>

      {/* 2. Dedicated WhatsApp Routing (Career HRD + Contact Us) */}
      <div className="space-y-5 rounded border border-[#dce4da] bg-white p-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-[#e5ebe3] pb-3">
          <div className="flex items-center gap-2">
            <MessageCircle size={17} className="text-[#1e7a38]" />
            <h3 className="font-serif text-base font-bold text-[#141c16]">
              2. WhatsApp Routing (Career HRD &amp; Contact Us)
            </h3>
          </div>
          <span className="rounded bg-[#e8f4eb] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#145627]">
            Live Synced to /career &amp; /contact
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="space-y-2 rounded border border-[#e1e8de] bg-[#f7f9f5] p-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#145627]">
              Corporate &amp; General
            </span>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#434d45]">
                Display Label
              </label>
              <input
                type="text"
                disabled={readOnly}
                value={formState.whatsappContacts.corporateDisplay}
                onChange={(e) => {
                  const display = e.target.value
                  setFormState({
                    ...formState,
                    whatsappContacts: {
                      ...formState.whatsappContacts,
                      corporateDisplay: display,
                      corporate: sanitizeDigits(display),
                    },
                  })
                }}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-white px-2.5 font-mono text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
                placeholder="+62 811-7600-6700"
              />
            </div>
            <p className="text-[10px] text-[#68736a]">
              Target URL: <span className="font-mono">wa.me/{formState.whatsappContacts.corporate}</span>
            </p>
          </div>

          <div className="space-y-2 rounded border border-[#e1e8de] bg-[#f7f9f5] p-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#1e7a38]">
              FOX HARRIS Hotel (HRD &amp; MICE)
            </span>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#434d45]">
                Display Label
              </label>
              <input
                type="text"
                disabled={readOnly}
                value={formState.whatsappContacts.foxHotelDisplay}
                onChange={(e) => {
                  const display = e.target.value
                  setFormState({
                    ...formState,
                    whatsappContacts: {
                      ...formState.whatsappContacts,
                      foxHotelDisplay: display,
                      foxHotel: sanitizeDigits(display),
                    },
                  })
                }}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-white px-2.5 font-mono text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
                placeholder="+62 811-7600-5999"
              />
            </div>
            <p className="text-[10px] text-[#68736a]">
              Target URL: <span className="font-mono">wa.me/{formState.whatsappContacts.foxHotel}</span>
            </p>
          </div>

          <div className="space-y-2 rounded border border-[#e1e8de] bg-[#f7f9f5] p-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#d92d52]">
              PekanbaruXchange (HRD &amp; Leasing)
            </span>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#434d45]">
                Display Label
              </label>
              <input
                type="text"
                disabled={readOnly}
                value={formState.whatsappContacts.pekanbaruXchangeDisplay}
                onChange={(e) => {
                  const display = e.target.value
                  setFormState({
                    ...formState,
                    whatsappContacts: {
                      ...formState.whatsappContacts,
                      pekanbaruXchangeDisplay: display,
                      pekanbaruXchange: sanitizeDigits(display),
                    },
                  })
                }}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-white px-2.5 font-mono text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
                placeholder="+62 811-7600-5000"
              />
            </div>
            <p className="text-[10px] text-[#68736a]">
              Target URL: <span className="font-mono">wa.me/{formState.whatsappContacts.pekanbaruXchange}</span>
            </p>
          </div>
        </div>
      </div>

      {/* 3. Company Structure Chart Image */}
      <div className="space-y-4 rounded border border-[#dce4da] bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2 border-b border-[#e5ebe3] pb-3">
          <GitBranch size={17} className="text-[#1e7a38]" />
          <h3 className="font-serif text-base font-bold text-[#141c16]">
            3. Company Structure Chart Image
          </h3>
        </div>

        <MediaPickerField
          label="Official Organizational Chart Image"
          value={formState.companyStructureImage}
          onChange={(url) => setFormState({ ...formState, companyStructureImage: url })}
          helperText="Displayed directly on /about#company-structure. Default uses official TMT Group & MahaDasha chart."
          disabled={readOnly}
        />
      </div>

      {/* 4. Office Info & Site Office Info */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
        <div className="space-y-4 rounded border border-[#dce4da] bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2 border-b border-[#e5ebe3] pb-3">
            <Building size={17} className="text-[#1e7a38]" />
            <h3 className="font-serif text-base font-bold text-[#141c16]">
              4. Jakarta Head Office
            </h3>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Address
            </label>
            <textarea
              rows={2}
              disabled={readOnly}
              value={formState.officeInfo.address}
              onChange={(e) =>
                setFormState({
                  ...formState,
                  officeInfo: { ...formState.officeInfo, address: e.target.value },
                })
              }
              className="w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] p-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none disabled:opacity-60"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Phone
              </label>
              <input
                type="text"
                disabled={readOnly}
                value={formState.officeInfo.phone}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    officeInfo: { ...formState.officeInfo, phone: e.target.value },
                  })
                }
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none disabled:opacity-60"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Fax
              </label>
              <input
                type="text"
                disabled={readOnly}
                value={formState.officeInfo.fax}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    officeInfo: { ...formState.officeInfo, fax: e.target.value },
                  })
                }
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none disabled:opacity-60"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded border border-[#dce4da] bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2 border-b border-[#e5ebe3] pb-3">
            <Building size={17} className="text-[#1e7a38]" />
            <h3 className="font-serif text-base font-bold text-[#141c16]">
              5. Pekanbaru Site Office
            </h3>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Address
            </label>
            <textarea
              rows={2}
              disabled={readOnly}
              value={formState.sideOfficeInfo.address}
              onChange={(e) =>
                setFormState({
                  ...formState,
                  sideOfficeInfo: { ...formState.sideOfficeInfo, address: e.target.value },
                })
              }
              className="w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] p-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none disabled:opacity-60"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                FOX Hotel Phone
              </label>
              <input
                type="text"
                disabled={readOnly}
                value={formState.sideOfficeInfo.phone}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    sideOfficeInfo: { ...formState.sideOfficeInfo, phone: e.target.value },
                  })
                }
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none disabled:opacity-60"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                PX Mall Phone
              </label>
              <input
                type="text"
                disabled={readOnly}
                value={formState.sideOfficeInfo.fax}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    sideOfficeInfo: { ...formState.sideOfficeInfo, fax: e.target.value },
                  })
                }
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none disabled:opacity-60"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 6. Email Routing & IP Security */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
        <div className="space-y-4 rounded border border-[#dce4da] bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2 border-b border-[#e5ebe3] pb-3">
            <Mail size={17} className="text-[#1e7a38]" />
            <h3 className="font-serif text-base font-bold text-[#141c16]">
              6. Official Email Routing
            </h3>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Contact Us Official Email
            </label>
            <input
              type="email"
              disabled={readOnly}
              value={formState.autoSendEmail.sendContactUs}
              onChange={(e) =>
                setFormState({
                  ...formState,
                  autoSendEmail: { ...formState.autoSendEmail, sendContactUs: e.target.value },
                })
              }
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              HRD Recruitment Email
            </label>
            <input
              type="email"
              disabled={readOnly}
              value={formState.autoSendEmail.sendCareerApplicationTo}
              onChange={(e) =>
                setFormState({
                  ...formState,
                  autoSendEmail: {
                    ...formState.autoSendEmail,
                    sendCareerApplicationTo: e.target.value,
                  },
                })
              }
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-4 rounded border border-[#dce4da] bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2 border-b border-[#e5ebe3] pb-3">
            <Shield size={17} className="text-[#1e7a38]" />
            <h3 className="font-serif text-base font-bold text-[#141c16]">
              7. IP Whitelist &amp; Backup
            </h3>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#141c16]">Enforce IP Whitelist Check</p>
              <p className="text-[11px] text-[#68736a]">Optional IP allowlist policy for CMS</p>
            </div>
            <button
              type="button"
              disabled={readOnly}
              onClick={() =>
                setFormState({ ...formState, checkIpLogin: !formState.checkIpLogin })
              }
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                formState.checkIpLogin ? 'bg-[#1e7a38]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  formState.checkIpLogin ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {formState.checkIpLogin && (
            <div className="space-y-2 rounded border border-[#e1e8de] bg-[#f7f9f5] p-3">
              <div className="flex flex-wrap gap-1.5">
                {formState.allowedIps.map((ip) => (
                  <span
                    key={ip}
                    className="inline-flex items-center gap-1 rounded border border-[#cdd8c9] bg-white px-2 py-0.5 font-mono text-[11px]"
                  >
                    {ip}
                    {!readOnly && (
                      <button
                        type="button"
                        onClick={() => handleRemoveIp(ip)}
                        className="text-[#68736a] hover:text-[#d92d52]"
                      >
                        ×
                      </button>
                    )}
                  </span>
                ))}
              </div>
              {!readOnly && (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newIpInput}
                    onChange={(e) => setNewIpInput(e.target.value)}
                    placeholder="e.g. 192.168.1.50"
                    className="h-8 flex-1 rounded border border-[#cdd8c9] bg-white px-2 text-xs focus:border-[#1e7a38] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddIp}
                    className="rounded bg-[#1e7a38] px-3 text-xs font-semibold text-white hover:bg-[#145627]"
                  >
                    Add
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Backup & Factory Reset */}
          <div className="border-t border-[#e5ebe3] pt-3">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#26332a]">
              Full CMS Data Backup / Restore
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex h-8 items-center gap-1.5 rounded border border-[#1e7a38] bg-[#e8f4eb] px-3 text-xs font-semibold text-[#145627] hover:bg-[#1e7a38] hover:text-white transition-colors"
              >
                <Download size={13} />
                <span>Export JSON</span>
              </button>
              {!readOnly && (
                <>
                  <button
                    type="button"
                    onClick={() => importRef.current?.click()}
                    className="inline-flex h-8 items-center gap-1.5 rounded border border-[#cdd8c9] bg-white px-3 text-xs font-semibold text-[#141c16] hover:bg-[#f7f9f5]"
                  >
                    <Upload size={13} />
                    <span>Import JSON</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmFactoryResetOpen(true)}
                    className="inline-flex h-8 items-center gap-1.5 rounded border border-[#f4c7d0] bg-[#fdf1f3] px-3 text-xs font-semibold text-[#b01e3f] hover:bg-[#d92d52] hover:text-white transition-colors"
                  >
                    <RotateCcw size={13} />
                    <span>Factory Reset All</span>
                  </button>
                  <input
                    ref={importRef}
                    type="file"
                    accept="application/json,.json"
                    className="hidden"
                    onChange={(e) => handleImport(e.target.files?.[0])}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmResetOpen}
        title="Reset General Configuration?"
        message="This restores General Config (logos, addresses, WhatsApp contacts, and status) to the clean PT Halla Mohana defaults."
        confirmLabel="Reset Config"
        onConfirm={handleResetConfig}
        onCancel={() => setConfirmResetOpen(false)}
      />

      <ConfirmDialog
        isOpen={confirmFactoryResetOpen}
        title="Factory Reset All CMS Data?"
        message="This clears all local edits across every CMS module (News, Gallery, Career, Contact, Pages, Config) and restores clean defaults."
        confirmLabel="Reset Everything"
        onConfirm={handleFactoryReset}
        onCancel={() => setConfirmFactoryResetOpen(false)}
      />
    </form>
  )
}
