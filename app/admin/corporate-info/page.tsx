'use client'

import { useState } from 'react'
import {
  useCMSState,
  initialCorporateInfo,
  appendActivityLog,
  useModulePermission,
} from '@/lib/cms-store'
import type { CorporateInfoItem } from '@/lib/cms-types'
import DataTable, { Column } from '@/components/admin/data-table'
import ModalDialog from '@/components/admin/modal-dialog'
import ConfirmDialog from '@/components/admin/confirm-dialog'
import { useToast } from '@/components/admin/toast-context'
import { NoViewAccessState, ReadOnlyNotice } from '@/components/admin/permission-banner'

export default function CorporateInfoPage() {
  const perm = useModulePermission('Corporate Info')
  const { showToast } = useToast()

  const [items, setItems] = useCMSState<CorporateInfoItem[]>(
    'corporate_info',
    initialCorporateInfo
  )
  const [modalOpen, setModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<CorporateInfoItem | null>(null)
  const [deletingItem, setDeletingItem] = useState<CorporateInfoItem | null>(null)
  const [slugTouched, setSlugTouched] = useState(false)

  const [formData, setFormData] = useState<{
    title: string
    date: string
    url: string
    category: string
    description: string
    visibility: boolean
  }>({
    title: '',
    date: new Date().toISOString().slice(0, 10),
    url: '',
    category: 'Shareholder Announcement',
    description: '',
    visibility: true,
  })

  if (!perm.canView) {
    return <NoViewAccessState moduleName="Corporate Info" />
  }

  const columns: Column<CorporateInfoItem>[] = [
    {
      key: 'no',
      label: 'No',
      sortable: true,
      render: (_, idx) => <span className="font-mono text-[#68736a]">{idx}</span>,
    },
    {
      key: 'date',
      label: 'Date',
      sortable: true,
      render: (item) => (
        <span className="whitespace-nowrap font-mono text-xs font-medium text-[#145627]">
          {item.date}
        </span>
      ),
    },
    {
      key: 'title',
      label: 'Notice Title',
      sortable: true,
      render: (item) => (
        <div>
          <span className="block font-bold text-[#141c16]">{item.title}</span>
          <span className="mt-0.5 inline-block rounded bg-[#edf3ea] px-2 py-0.5 text-[10px] font-semibold text-[#145627]">
            {item.category}
          </span>
        </div>
      ),
    },
    {
      key: 'url',
      label: 'Slug',
      sortable: true,
      render: (item) => (
        <span className="font-mono text-xs text-[#434d45]">/corporate/{item.url}</span>
      ),
    },
    {
      key: 'updated',
      label: 'Updated',
      sortable: true,
      render: (item) => <span className="text-[#68736a]">{item.updated}</span>,
    },
  ]

  const handleToggleVisibility = (item: CorporateInfoItem) => {
    if (!perm.canToggleVisibility) return
    const nextVis = !item.visibility
    setItems(
      items.map((i) =>
        i.id === item.id
          ? { ...i, visibility: nextVis, updated: new Date().toISOString().slice(0, 10) }
          : i
      )
    )
    appendActivityLog({
      action: nextVis ? 'Published Corporate Notice' : 'Hidden Corporate Notice',
      module: 'Corporate Info',
      details: item.title,
    })
    showToast(`"${item.title}" ${nextVis ? 'published' : 'hidden'}.`, 'info')
  }

  const handleEdit = (item: CorporateInfoItem) => {
    setEditingItem(item)
    setSlugTouched(true)
    setFormData({
      title: item.title,
      date: item.date,
      url: item.url,
      category: item.category,
      description: item.description || '',
      visibility: item.visibility,
    })
    setModalOpen(true)
  }

  const confirmDelete = () => {
    if (!deletingItem) return
    setItems(items.filter((i) => i.id !== deletingItem.id))
    appendActivityLog({
      action: 'Deleted Corporate Notice',
      module: 'Corporate Info',
      status: 'warning',
      details: deletingItem.title,
    })
    showToast(`Deleted "${deletingItem.title}".`, 'info')
    setDeletingItem(null)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim() || !formData.url.trim()) return

    const now = new Date().toISOString().slice(0, 10)
    const cleanSlug = formData.url
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/(^-|-$)+/g, '')

    if (editingItem) {
      setItems(
        items.map((i) =>
          i.id === editingItem.id
            ? { ...i, ...formData, title: formData.title.trim(), url: cleanSlug, updated: now }
            : i
        )
      )
      appendActivityLog({
        action: 'Updated Corporate Notice',
        module: 'Corporate Info',
        details: formData.title,
      })
      showToast('Corporate announcement updated.')
    } else {
      const newItem: CorporateInfoItem = {
        id: `corp-${Date.now()}`,
        no: items.length + 1,
        title: formData.title.trim(),
        date: formData.date || now,
        url: cleanSlug,
        category: formData.category,
        description: formData.description.trim(),
        createTime: now,
        updated: now,
        visibility: formData.visibility,
      }
      setItems([newItem, ...items])
      appendActivityLog({
        action: 'Published Corporate Notice',
        module: 'Corporate Info',
        details: newItem.title,
      })
      showToast('Corporate announcement created!')
    }

    setModalOpen(false)
    setEditingItem(null)
  }

  return (
    <div className="space-y-6">
      <ReadOnlyNotice perm={perm} />

      <div>
        <h2 className="font-serif text-2xl font-bold text-[#141c16]">Corporate Information</h2>
        <p className="mt-1 text-xs text-[#68736a]">
          Kelola pengumuman pemegang saham, laporan tata kelola GCG (TARIF), dan resolusi direksi.
        </p>
      </div>

      <DataTable
        data={items}
        columns={columns}
        searchPlaceholder="Search announcements by title, category, or slug..."
        onToggleVisibility={perm.canToggleVisibility ? handleToggleVisibility : undefined}
        onEdit={perm.canEdit ? handleEdit : undefined}
        onDelete={perm.canDelete ? (item) => setDeletingItem(item) : undefined}
        onAddNew={
          perm.canCreate
            ? () => {
                setEditingItem(null)
                setSlugTouched(false)
                setFormData({
                  title: '',
                  date: new Date().toISOString().slice(0, 10),
                  url: '',
                  category: 'Shareholder Announcement',
                  description: '',
                  visibility: true,
                })
                setModalOpen(true)
              }
            : undefined
        }
        addNewLabel="Add Announcement"
      />

      <ModalDialog
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit Corporate Info' : 'New Corporate Announcement'}
        subtitle="Publikasikan keterbukaan informasi dan laporan tata kelola."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Title <span className="text-[#d92d52]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => {
                const titleVal = e.target.value
                const slug = titleVal
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/(^-|-$)+/g, '')
                setFormData((prev) => ({
                  ...prev,
                  title: titleVal,
                  url: !slugTouched && !editingItem ? slug : prev.url,
                }))
              }}
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Notice Date
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
              >
                <option value="Shareholder Announcement">Shareholder Announcement</option>
                <option value="Governance & Compliance">Governance &amp; Compliance</option>
                <option value="Board Resolution">Board Resolution</option>
                <option value="Financial Disclosure">Financial Disclosure</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              URL Slug <span className="text-[#d92d52]">*</span>
            </label>
            <div className="flex items-center rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 focus-within:border-[#1e7a38] focus-within:bg-white">
              <span className="mr-1 font-mono text-xs text-[#68736a]">/corporate/</span>
              <input
                type="text"
                required
                value={formData.url}
                onChange={(e) => {
                  setSlugTouched(true)
                  setFormData({ ...formData, url: e.target.value })
                }}
                className="h-9 flex-1 bg-transparent font-mono text-xs text-[#141c16] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Summary / Details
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
              Save Information
            </button>
          </div>
        </form>
      </ModalDialog>

      <ConfirmDialog
        isOpen={Boolean(deletingItem)}
        title="Delete Corporate Notice?"
        message={`Delete "${deletingItem?.title}"?`}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeletingItem(null)}
      />
    </div>
  )
}
