'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MapPin, Tag, ExternalLink } from 'lucide-react'
import {
  useCMSState,
  initialProjects,
  appendActivityLog,
  useModulePermission,
} from '@/lib/cms-store'
import type { ProjectItem } from '@/lib/cms-types'
import DataTable, { Column } from '@/components/admin/data-table'
import ModalDialog from '@/components/admin/modal-dialog'
import ConfirmDialog from '@/components/admin/confirm-dialog'
import MediaPickerField from '@/components/admin/media-picker-field'
import { useToast } from '@/components/admin/toast-context'
import { NoViewAccessState, ReadOnlyNotice } from '@/components/admin/permission-banner'

export default function ManageProjectsPage() {
  const perm = useModulePermission('Manage Project')
  const { showToast } = useToast()

  const [projects, setProjects] = useCMSState<ProjectItem[]>('projects', initialProjects)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null)
  const [deletingProject, setDeletingProject] = useState<ProjectItem | null>(null)

  const [formData, setFormData] = useState<{
    title: string
    category: string
    location: string
    image: string
    description: string
    visibility: boolean
  }>({
    title: '',
    category: 'Hotel',
    location: 'Jl. Riau No. 147, Pekanbaru, Riau',
    image: '/images/New-Asset/Hotel/Lobby.png',
    description: '',
    visibility: true,
  })

  if (!perm.canView) {
    return <NoViewAccessState moduleName="Manage Project" />
  }

  const columns: Column<ProjectItem>[] = [
    {
      key: 'no',
      label: 'No',
      sortable: true,
      render: (_, idx) => <span className="font-mono text-[#68736a]">{idx}</span>,
    },
    {
      key: 'title',
      label: 'Property Project',
      sortable: true,
      render: (item) => (
        <div className="flex items-center gap-3">
          <img
            src={item.image}
            alt={item.title}
            className="h-11 w-16 shrink-0 rounded border border-[#dce4da] object-cover"
          />
          <div>
            <span className="block font-bold text-[#141c16]">{item.title}</span>
            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[10px]">
              <span className="inline-flex items-center gap-1 rounded bg-[#e8f4eb] px-1.5 py-0.5 font-semibold text-[#145627]">
                <Tag size={10} />
                <span>{item.category}</span>
              </span>
              <span className="inline-flex items-center gap-0.5 text-[#68736a]">
                <MapPin size={10} />
                <span>{item.location}</span>
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'createTime',
      label: 'Created',
      sortable: true,
      render: (item) => <span className="text-[#68736a]">{item.createTime}</span>,
    },
    {
      key: 'updated',
      label: 'Updated',
      sortable: true,
      render: (item) => <span className="text-[#68736a]">{item.updated}</span>,
    },
  ]

  const handleToggleVisibility = (item: ProjectItem) => {
    if (!perm.canToggleVisibility) return
    const nextVis = !item.visibility
    setProjects(
      projects.map((p) =>
        p.id === item.id
          ? { ...p, visibility: nextVis, updated: new Date().toISOString().slice(0, 10) }
          : p
      )
    )
    appendActivityLog({
      action: nextVis ? 'Published Property Project' : 'Hidden Property Project',
      module: 'Manage Project',
      details: item.title,
    })
    showToast(`"${item.title}" ${nextVis ? 'visible' : 'hidden'} on /properties.`, 'info')
  }

  const handleEdit = (item: ProjectItem) => {
    setEditingProject(item)
    setFormData({
      title: item.title,
      category: item.category,
      location: item.location,
      image: item.image,
      description: item.description || '',
      visibility: item.visibility,
    })
    setModalOpen(true)
  }

  const confirmDelete = () => {
    if (!deletingProject) return
    setProjects(projects.filter((p) => p.id !== deletingProject.id))
    appendActivityLog({
      action: 'Deleted Property Project',
      module: 'Manage Project',
      status: 'warning',
      details: deletingProject.title,
    })
    showToast(`Deleted "${deletingProject.title}".`, 'info')
    setDeletingProject(null)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim()) return

    const now = new Date().toISOString().slice(0, 10)

    if (editingProject) {
      setProjects(
        projects.map((p) =>
          p.id === editingProject.id
            ? {
                ...p,
                ...formData,
                title: formData.title.trim(),
                updated: now,
              }
            : p
        )
      )
      appendActivityLog({
        action: 'Updated Property Project',
        module: 'Manage Project',
        details: formData.title,
      })
      showToast('Property details saved and synced to /properties.')
    } else {
      const newProj: ProjectItem = {
        id: `proj-${Date.now()}`,
        no: projects.length + 1,
        title: formData.title.trim(),
        category: formData.category,
        location: formData.location.trim() || 'Pekanbaru, Riau',
        image: formData.image || '/images/New-Asset/Hotel/Lobby.png',
        description: formData.description.trim(),
        createTime: now,
        updated: now,
        visibility: formData.visibility,
      }
      setProjects([...projects, newProj])
      appendActivityLog({
        action: 'Added Property Project',
        module: 'Manage Project',
        details: newProj.title,
      })
      showToast('New property added to portfolio!')
    }

    setModalOpen(false)
    setEditingProject(null)
  }

  return (
    <div className="space-y-6">
      <ReadOnlyNotice perm={perm} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#141c16]">Manage Project</h2>
          <p className="mt-1 text-xs text-[#68736a]">
            Kelola portofolio properti unggulan PT Halla Mohana (FOX HARRIS Hotel Pekanbaru &amp; PekanbaruXchange).
          </p>
        </div>
        <Link
          href="/properties"
          target="_blank"
          className="inline-flex h-9 items-center gap-1.5 rounded border border-[#cdd8c9] bg-white px-3.5 text-xs font-semibold text-[#145627] hover:border-[#1e7a38]"
        >
          <span>Preview /properties</span>
          <ExternalLink size={13} />
        </Link>
      </div>

      <DataTable
        data={projects}
        columns={columns}
        searchPlaceholder="Search project by title, category, or location..."
        onToggleVisibility={perm.canToggleVisibility ? handleToggleVisibility : undefined}
        onEdit={perm.canEdit ? handleEdit : undefined}
        onDelete={perm.canDelete ? (item) => setDeletingProject(item) : undefined}
        onAddNew={
          perm.canCreate
            ? () => {
                setEditingProject(null)
                setFormData({
                  title: '',
                  category: 'Hotel',
                  location: 'Jl. Riau No. 147, Pekanbaru, Riau',
                  image: '/images/New-Asset/Hotel/Lobby.png',
                  description: '',
                  visibility: true,
                })
                setModalOpen(true)
              }
            : undefined
        }
        addNewLabel="Add Project"
      />

      <ModalDialog
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingProject ? 'Edit Property Project' : 'Add Property Project'}
        subtitle="Konfigurasi nama properti, lokasi, gambar utama, dan ringkasan spesifikasi."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Project Title / Property Name <span className="text-[#d92d52]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
              placeholder="e.g. FOX HARRIS Hotel Pekanbaru"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
              >
                <option value="Hotel">Hotel</option>
                <option value="Mall & Retail">Mall &amp; Retail</option>
                <option value="Mixed-Use">Mixed-Use Development</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Location
              </label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <MediaPickerField
            label="Featured Image"
            value={formData.image}
            onChange={(url) => setFormData({ ...formData, image: url })}
            required
          />

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Project Description
            </label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] p-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
            />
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
              Save Project
            </button>
          </div>
        </form>
      </ModalDialog>

      <ConfirmDialog
        isOpen={Boolean(deletingProject)}
        title="Delete Property Project?"
        message={`Remove "${deletingProject?.title}" from the portfolio list?`}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeletingProject(null)}
      />
    </div>
  )
}
