'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Briefcase,
  Users,
  MessageCircle,
  ArrowUpRight,
  Settings,
} from 'lucide-react'
import {
  useCMSState,
  initialCareers,
  initialApplicants,
  initialGeneralConfig,
  appendActivityLog,
  useModulePermission,
} from '@/lib/cms-store'
import type { CareerItem, CareerApplicant, CMSCareerUnit, GeneralConfig } from '@/lib/cms-types'
import DataTable, { Column } from '@/components/admin/data-table'
import ModalDialog from '@/components/admin/modal-dialog'
import ConfirmDialog from '@/components/admin/confirm-dialog'
import { useToast } from '@/components/admin/toast-context'
import { NoViewAccessState, ReadOnlyNotice } from '@/components/admin/permission-banner'

const UNIT_LABELS: Record<CMSCareerUnit, string> = {
  'fox-hotel': 'FOX HARRIS Hotel Pekanbaru',
  pekanbaruxchange: 'PekanbaruXchange (Mall)',
}

const DEPT_LABELS: Record<string, string> = {
  operations: 'Operations',
  marketing: 'Commercial & Marketing',
  culinary: 'Culinary & F&B',
}

export default function ManageCareerPage() {
  const perm = useModulePermission('Careers')
  const { showToast } = useToast()

  const [activeTab, setActiveTab] = useState<'jobs' | 'applicants'>('jobs')
  const [unitFilter, setUnitFilter] = useState<'all' | CMSCareerUnit>('all')
  const [careers, setCareers] = useCMSState<CareerItem[]>('careers', initialCareers)
  const [applicants, setApplicants] = useCMSState<CareerApplicant[]>('applicants', initialApplicants)
  const [config] = useCMSState<GeneralConfig>('general_config', initialGeneralConfig)

  const [modalOpen, setModalOpen] = useState(false)
  const [editingCareer, setEditingCareer] = useState<CareerItem | null>(null)
  const [deletingCareer, setDeletingCareer] = useState<CareerItem | null>(null)

  const [formData, setFormData] = useState<{
    title: string
    unit: CMSCareerUnit
    department: string
    type: string
    description: string
    responsibilitiesText: string
    qualificationsText: string
    visibility: boolean
  }>({
    title: '',
    unit: 'fox-hotel',
    department: 'operations',
    type: 'Full-time',
    description: '',
    responsibilitiesText: '',
    qualificationsText: '',
    visibility: true,
  })

  if (!perm.canView) {
    return <NoViewAccessState moduleName="Careers" />
  }

  const filteredCareers =
    unitFilter === 'all' ? careers : careers.filter((c) => c.unit === unitFilter)

  const columns: Column<CareerItem>[] = [
    {
      key: 'no',
      label: 'No',
      sortable: true,
      render: (_, idx) => <span className="font-mono text-[#68736a]">{idx}</span>,
    },
    {
      key: 'title',
      label: 'Position & Operating Unit',
      sortable: true,
      render: (item) => {
        const isHotel = item.unit === 'fox-hotel'
        const waDisplay = isHotel
          ? config.whatsappContacts.foxHotelDisplay
          : config.whatsappContacts.pekanbaruXchangeDisplay
        return (
          <div>
            <span className="block font-bold text-[#141c16]">{item.title}</span>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px]">
              <span
                className={`rounded px-2 py-0.5 font-semibold ${
                  isHotel
                    ? 'bg-[#e8f4eb] text-[#145627]'
                    : 'bg-[#fdf1f3] text-[#b01e3f]'
                }`}
              >
                {UNIT_LABELS[item.unit] ?? item.unit}
              </span>
              <span className="rounded bg-[#f1f5ef] px-2 py-0.5 font-medium text-[#434d45]">
                {DEPT_LABELS[item.department] ?? item.department}
              </span>
              <span className="font-mono text-[#68736a]">WA HRD: {waDisplay}</span>
            </div>
          </div>
        )
      },
    },
    {
      key: 'applicantCount',
      label: 'Applicants',
      sortable: true,
      render: (item) => (
        <span className="font-mono font-semibold text-[#145627]">{item.applicantCount ?? 0}</span>
      ),
    },
    {
      key: 'updated',
      label: 'Updated',
      sortable: true,
      render: (item) => <span className="text-[#68736a]">{item.updated}</span>,
    },
  ]

  const openCreateModal = () => {
    setEditingCareer(null)
    setFormData({
      title: '',
      unit: unitFilter === 'all' ? 'fox-hotel' : unitFilter,
      department: 'operations',
      type: 'Full-time',
      description: '',
      responsibilitiesText: '',
      qualificationsText: '',
      visibility: true,
    })
    setModalOpen(true)
  }

  const handleEdit = (item: CareerItem) => {
    setEditingCareer(item)
    setFormData({
      title: item.title,
      unit: item.unit || 'fox-hotel',
      department: item.department || 'operations',
      type: item.type || 'Full-time',
      description: item.description || '',
      responsibilitiesText: (item.responsibilities || []).join('\n'),
      qualificationsText: (item.qualifications || []).join('\n'),
      visibility: item.visibility,
    })
    setModalOpen(true)
  }

  const handleToggleVisibility = (item: CareerItem) => {
    if (!perm.canToggleVisibility) return
    const nextVis = !item.visibility
    setCareers(
      careers.map((c) =>
        c.id === item.id
          ? { ...c, visibility: nextVis, updated: new Date().toISOString().slice(0, 10) }
          : c
      )
    )
    appendActivityLog({
      action: nextVis ? 'Published Career Vacancy' : 'Hidden Career Vacancy',
      module: 'Careers',
      details: `${item.title} (${UNIT_LABELS[item.unit]})`,
    })
    showToast(`"${item.title}" ${nextVis ? 'published live' : 'hidden from /career'}.`, 'info')
  }

  const confirmDelete = () => {
    if (!deletingCareer) return
    setCareers(careers.filter((c) => c.id !== deletingCareer.id))
    appendActivityLog({
      action: 'Deleted Career Vacancy',
      module: 'Careers',
      status: 'warning',
      details: deletingCareer.title,
    })
    showToast(`Vacancy "${deletingCareer.title}" deleted.`, 'info')
    setDeletingCareer(null)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim()) return

    const now = new Date().toISOString().slice(0, 10)
    const responsibilities = formData.responsibilitiesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
    const qualifications = formData.qualificationsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)

    if (editingCareer) {
      setCareers(
        careers.map((c) =>
          c.id === editingCareer.id
            ? {
                ...c,
                title: formData.title.trim(),
                unit: formData.unit,
                department: formData.department,
                location: 'Pekanbaru',
                type: formData.type,
                description: formData.description.trim(),
                responsibilities,
                qualifications,
                visibility: formData.visibility,
                updated: now,
              }
            : c
        )
      )
      appendActivityLog({
        action: 'Updated Career Vacancy',
        module: 'Careers',
        details: `${formData.title} (${UNIT_LABELS[formData.unit]})`,
      })
      showToast('Career vacancy updated and synced live to /career.')
    } else {
      const slugId =
        formData.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') +
        '-' +
        Date.now().toString().slice(-4)
      const newJob: CareerItem = {
        id: slugId,
        no: careers.length + 1,
        title: formData.title.trim(),
        unit: formData.unit,
        department: formData.department,
        location: 'Pekanbaru',
        type: formData.type,
        description: formData.description.trim(),
        responsibilities,
        qualifications,
        createTime: now,
        updated: now,
        visibility: formData.visibility,
        applicantCount: 0,
      }
      setCareers([newJob, ...careers])
      appendActivityLog({
        action: 'Created Career Vacancy',
        module: 'Careers',
        details: `${newJob.title} (${UNIT_LABELS[newJob.unit]})`,
      })
      showToast('New career vacancy published live to /career!')
    }

    setModalOpen(false)
    setEditingCareer(null)
  }

  const updateApplicantStatus = (id: string, status: CareerApplicant['status']) => {
    if (!perm.canEdit) return
    setApplicants(applicants.map((a) => (a.id === id ? { ...a, status } : a)))
    appendActivityLog({
      action: 'Updated Applicant Status',
      module: 'Careers',
      details: `Changed applicant status to ${status}.`,
    })
    showToast(`Applicant status updated to ${status}.`, 'info')
  }

  return (
    <div className="space-y-6">
      <ReadOnlyNotice perm={perm} />

      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#141c16]">Career Management</h2>
          <p className="mt-1 text-xs text-[#68736a]">
            Kelola lowongan khusus 2 unit operasional (FOX HARRIS Hotel Pekanbaru &amp; PekanbaruXchange) beserta routing WhatsApp HRD terpisah.
          </p>
        </div>
        <Link
          href="/career"
          target="_blank"
          className="inline-flex h-9 items-center gap-1.5 rounded border border-[#cdd8c9] bg-white px-3.5 text-xs font-semibold text-[#145627] hover:border-[#1e7a38]"
        >
          <span>Preview /career</span>
          <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* 2 Dedicated HRD WhatsApp Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex items-center justify-between rounded border border-[#dce4da] border-l-4 border-l-[#1e7a38] bg-white p-4 shadow-xs">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1e7a38]">
              Unit 1 · Hotel Recruitment
            </span>
            <h3 className="font-serif text-base font-bold text-[#141c16]">
              HRD FOX HARRIS Hotel Pekanbaru
            </h3>
            <p className="mt-0.5 font-mono text-xs font-semibold text-[#145627]">
              WA: {config.whatsappContacts.foxHotelDisplay}
            </p>
          </div>
          <Link
            href="/admin/general-config"
            className="inline-flex items-center gap-1 rounded border border-[#cdd8c9] bg-[#f7f9f5] px-2.5 py-1.5 text-[11px] font-semibold text-[#434d45] hover:border-[#1e7a38] hover:text-[#145627]"
          >
            <Settings size={12} />
            <span>Edit WA</span>
          </Link>
        </div>

        <div className="flex items-center justify-between rounded border border-[#dce4da] border-l-4 border-l-[#d92d52] bg-white p-4 shadow-xs">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#d92d52]">
              Unit 2 · Lifestyle Mall Recruitment
            </span>
            <h3 className="font-serif text-base font-bold text-[#141c16]">
              HRD PekanbaruXchange (Mall)
            </h3>
            <p className="mt-0.5 font-mono text-xs font-semibold text-[#b01e3f]">
              WA: {config.whatsappContacts.pekanbaruXchangeDisplay}
            </p>
          </div>
          <Link
            href="/admin/general-config"
            className="inline-flex items-center gap-1 rounded border border-[#cdd8c9] bg-[#f7f9f5] px-2.5 py-1.5 text-[11px] font-semibold text-[#434d45] hover:border-[#d92d52] hover:text-[#b01e3f]"
          >
            <Settings size={12} />
            <span>Edit WA</span>
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#dce4da] rounded bg-white px-4 shadow-xs">
        <button
          type="button"
          onClick={() => setActiveTab('jobs')}
          className={`flex items-center gap-2 border-b-2 px-4 py-3 text-xs font-semibold tracking-wide transition-all ${
            activeTab === 'jobs'
              ? 'border-[#1e7a38] text-[#145627]'
              : 'border-transparent text-[#68736a] hover:text-[#141c16]'
          }`}
        >
          <Briefcase size={15} />
          <span>Job Vacancies ({careers.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('applicants')}
          className={`flex items-center gap-2 border-b-2 px-4 py-3 text-xs font-semibold tracking-wide transition-all ${
            activeTab === 'applicants'
              ? 'border-[#d92d52] text-[#b01e3f]'
              : 'border-transparent text-[#68736a] hover:text-[#141c16]'
          }`}
        >
          <Users size={15} />
          <span>Applicants Logged ({applicants.length})</span>
        </button>
      </div>

      {/* TAB 1: JOB VACANCIES */}
      {activeTab === 'jobs' && (
        <DataTable
          data={filteredCareers}
          columns={columns}
          searchPlaceholder="Search vacancy by title, unit, or department..."
          onToggleVisibility={perm.canToggleVisibility ? handleToggleVisibility : undefined}
          onEdit={perm.canEdit ? handleEdit : undefined}
          onDelete={perm.canDelete ? (item) => setDeletingCareer(item) : undefined}
          onAddNew={perm.canCreate ? openCreateModal : undefined}
          addNewLabel="Post Vacancy"
          headerAction={
            <div className="flex items-center gap-1 rounded border border-[#cdd8c9] bg-[#f7f9f5] p-0.5">
              {(
                [
                  { id: 'all', label: 'All Units' },
                  { id: 'fox-hotel', label: 'FOX Hotel' },
                  { id: 'pekanbaruxchange', label: 'PX Mall' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setUnitFilter(opt.id)}
                  className={`rounded px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    unitFilter === opt.id
                      ? 'bg-[#1e7a38] text-white'
                      : 'text-[#434d45] hover:text-[#141c16]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          }
        />
      )}

      {/* TAB 2: APPLICANTS */}
      {activeTab === 'applicants' && (
        <div className="overflow-x-auto rounded border border-[#dce4da] bg-white shadow-xs">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#e1e8de] bg-[#f7f9f5] text-[#434d45]">
              <tr>
                <th className="px-4 py-3 font-semibold uppercase">No</th>
                <th className="px-4 py-3 font-semibold uppercase">Applicant</th>
                <th className="px-4 py-3 font-semibold uppercase">Unit &amp; Position</th>
                <th className="px-4 py-3 font-semibold uppercase">Contact</th>
                <th className="px-4 py-3 font-semibold uppercase">Submitted</th>
                <th className="px-4 py-3 font-semibold uppercase">Status</th>
                <th className="px-4 py-3 text-right font-semibold uppercase">Follow-up</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef2ec] text-[#141c16]">
              {applicants.map((a, i) => {
                const digits = a.phone.replace(/\D/g, '')
                const waFollowUp = `https://wa.me/${digits}?text=${encodeURIComponent(
                  `Halo ${a.fullName}, kami dari HRD PT Halla Mohana terkait lamaran Anda untuk posisi ${a.jobTitle}.`
                )}`
                return (
                  <tr key={a.id} className="hover:bg-[#fafcf9]">
                    <td className="px-4 py-3.5 font-mono text-[#68736a]">{i + 1}</td>
                    <td className="px-4 py-3.5">
                      <span className="block font-bold">{a.fullName}</span>
                      {a.note && (
                        <span className="block max-w-xs truncate text-[11px] text-[#68736a]">
                          {a.note}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="block font-semibold text-[#145627]">{a.jobTitle}</span>
                      {a.unit && (
                        <span className="text-[10px] text-[#68736a]">{UNIT_LABELS[a.unit]}</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-[#434d45]">
                      <p>{a.email}</p>
                      <p className="font-mono text-[11px] text-[#68736a]">{a.phone}</p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-[11px] text-[#68736a]">
                      {a.submittedAt}
                    </td>
                    <td className="px-4 py-3.5">
                      <select
                        value={a.status}
                        disabled={!perm.canEdit}
                        onChange={(e) =>
                          updateApplicantStatus(a.id, e.target.value as CareerApplicant['status'])
                        }
                        className="rounded border border-[#cdd8c9] bg-[#f7f9f5] px-2 py-1 text-xs font-semibold text-[#141c16] focus:border-[#1e7a38] focus:outline-none disabled:opacity-60"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Interview">Interview</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <a
                        href={waFollowUp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded bg-[#e8f4eb] px-2.5 py-1 text-xs font-semibold text-[#145627] hover:bg-[#1e7a38] hover:text-white transition-colors"
                      >
                        <MessageCircle size={12} />
                        <span>WhatsApp</span>
                      </a>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* CRUD Job Modal */}
      <ModalDialog
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCareer ? 'Edit Career Vacancy' : 'Post New Career Vacancy'}
        subtitle="Pilih salah satu dari 2 unit resmi (FOX Hotel atau PekanbaruXchange)."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Position Title <span className="text-[#d92d52]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
              placeholder="e.g. Guest Relations Officer"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Operating Unit (2 Choices)
              </label>
              <select
                value={formData.unit}
                onChange={(e) =>
                  setFormData({ ...formData, unit: e.target.value as CMSCareerUnit })
                }
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
              >
                <option value="fox-hotel">FOX HARRIS Hotel Pekanbaru</option>
                <option value="pekanbaruxchange">PekanbaruXchange (Mall)</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Department
              </label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
              >
                <option value="operations">Operations</option>
                <option value="marketing">Commercial &amp; Marketing</option>
                <option value="culinary">Culinary &amp; F&amp;B</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Employment Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
              >
                <option value="Full-time">Full-time</option>
                <option value="Contract">Contract</option>
                <option value="Part-time">Part-time</option>
              </select>
            </div>
          </div>

          <div className="rounded border border-[#dce4da] bg-[#f7f9f5] px-3 py-2 text-[11px] text-[#434d45]">
            Pelamar untuk posisi ini akan diarahkan otomatis ke{' '}
            <strong className="text-[#145627]">
              {formData.unit === 'fox-hotel'
                ? `HRD FOX HARRIS Hotel (${config.whatsappContacts.foxHotelDisplay})`
                : `HRD PekanbaruXchange (${config.whatsappContacts.pekanbaruXchangeDisplay})`}
            </strong>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Short Role Summary
            </label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] p-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
              placeholder="1-2 sentence overview displayed on the open positions list..."
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Responsibilities (1 per line)
              </label>
              <textarea
                rows={4}
                value={formData.responsibilitiesText}
                onChange={(e) =>
                  setFormData({ ...formData, responsibilitiesText: e.target.value })
                }
                className="w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] p-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
                placeholder="Supervise daily operations..."
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Qualifications (1 per line)
              </label>
              <textarea
                rows={4}
                value={formData.qualificationsText}
                onChange={(e) =>
                  setFormData({ ...formData, qualificationsText: e.target.value })
                }
                className="w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] p-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
                placeholder="Minimum 2 years experience..."
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-[#e5ebe3] pt-4">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded border border-[#cdd8c9] px-4 py-2 text-xs font-semibold text-[#434d45] hover:bg-[#f1f5ef]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-[#1e7a38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#145627]"
            >
              Save Vacancy
            </button>
          </div>
        </form>
      </ModalDialog>

      <ConfirmDialog
        isOpen={Boolean(deletingCareer)}
        title="Delete Career Vacancy?"
        message={`Remove "${deletingCareer?.title}" from CMS and public /career page?`}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeletingCareer(null)}
      />
    </div>
  )
}
