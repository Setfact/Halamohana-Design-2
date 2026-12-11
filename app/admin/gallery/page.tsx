'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import {
  useCMSState,
  initialGallery,
  appendActivityLog,
  useModulePermission,
} from '@/lib/cms-store'
import type { CMSGalleryCategory, GalleryItem } from '@/lib/cms-types'
import DataTable, { Column } from '@/components/admin/data-table'
import ModalDialog from '@/components/admin/modal-dialog'
import ConfirmDialog from '@/components/admin/confirm-dialog'
import MediaPickerField from '@/components/admin/media-picker-field'
import { useToast } from '@/components/admin/toast-context'
import { NoViewAccessState, ReadOnlyNotice } from '@/components/admin/permission-banner'

const GALLERY_CATEGORY_LABELS: Record<string, string> = {
  'fox-hotel': 'FOX HARRIS Hotel',
  pekanbaruxchange: 'PekanbaruXchange',
  events: 'Events & Culinary',
}

export default function ManageGalleryPage() {
  const perm = useModulePermission('Gallery')
  const { showToast } = useToast()

  const [gallery, setGallery] = useCMSState<GalleryItem[]>('gallery', initialGallery)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null)
  const [deletingItem, setDeletingItem] = useState<GalleryItem | null>(null)

  const [formData, setFormData] = useState<{
    fullName: string
    phone: string
    email: string
    title: string
    image: string
    category: CMSGalleryCategory | string
    visibility: boolean
  }>({
    fullName: 'PT Halla Mohana Media',
    phone: '+62 761 741 5999',
    email: 'info@hallamohana.co.id',
    title: '',
    image: '/images/New-Asset/Hotel/Pool.png',
    category: 'fox-hotel',
    visibility: true,
  })

  if (!perm.canView) {
    return <NoViewAccessState moduleName="Gallery" />
  }

  const columns: Column<GalleryItem>[] = [
    {
      key: 'no',
      label: 'No',
      sortable: true,
      render: (_, idx) => <span className="font-mono text-[#68736a]">{idx}</span>,
    },
    {
      key: 'title',
      label: 'Photo & Category',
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
            <div className="mt-0.5 flex items-center gap-2 text-[10px]">
              <span className="rounded bg-[#e8f4eb] px-2 py-0.5 font-semibold text-[#145627]">
                {GALLERY_CATEGORY_LABELS[item.category] ?? item.category}
              </span>
              <span className="text-[#68736a]">{item.fullName}</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'phone',
      label: 'Credit Contact',
      sortable: true,
      render: (item) => (
        <div className="text-[11px] text-[#434d45]">
          <p className="font-mono">{item.phone}</p>
          <p className="text-[#1e7a38]">{item.email}</p>
        </div>
      ),
    },
    {
      key: 'createTime',
      label: 'Added',
      sortable: true,
      render: (item) => (
        <span className="whitespace-nowrap font-mono text-[11px] text-[#68736a]">
          {item.createTime}
        </span>
      ),
    },
  ]

  const handleEdit = (item: GalleryItem) => {
    setEditingItem(item)
    setFormData({
      fullName: item.fullName,
      phone: item.phone,
      email: item.email,
      title: item.title,
      image: item.image,
      category: item.category,
      visibility: item.visibility,
    })
    setModalOpen(true)
  }

  const handleToggleVisibility = (item: GalleryItem) => {
    if (!perm.canToggleVisibility) return
    const nextVis = !item.visibility
    setGallery(gallery.map((g) => (g.id === item.id ? { ...g, visibility: nextVis } : g)))
    appendActivityLog({
      action: nextVis ? 'Published Gallery Photo' : 'Hidden Gallery Photo',
      module: 'Gallery',
      details: item.title,
    })
    showToast(`"${item.title}" ${nextVis ? 'visible' : 'hidden'} on /gallery.`, 'info')
  }

  const confirmDelete = () => {
    if (!deletingItem) return
    setGallery(gallery.filter((g) => g.id !== deletingItem.id))
    appendActivityLog({
      action: 'Deleted Gallery Photo',
      module: 'Gallery',
      status: 'warning',
      details: deletingItem.title,
    })
    showToast(`Deleted "${deletingItem.title}".`, 'info')
    setDeletingItem(null)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim() || !formData.image.trim()) return

    const now = new Date().toISOString().slice(0, 10)

    if (editingItem) {
      setGallery(
        gallery.map((g) =>
          g.id === editingItem.id
            ? {
                ...g,
                ...formData,
                title: formData.title.trim(),
              }
            : g
        )
      )
      appendActivityLog({
        action: 'Updated Gallery Photo',
        module: 'Gallery',
        details: formData.title,
      })
      showToast('Gallery photo updated and synced to /gallery.')
    } else {
      const newItem: GalleryItem = {
        id: `gal-${Date.now()}`,
        no: gallery.length + 1,
        fullName: formData.fullName.trim() || 'PT Halla Mohana Media',
        phone: formData.phone.trim() || '-',
        email: formData.email.trim() || '-',
        title: formData.title.trim(),
        image: formData.image.trim(),
        category: formData.category,
        createTime: now,
        visibility: formData.visibility,
      }
      setGallery([newItem, ...gallery])
      appendActivityLog({
        action: 'Added Gallery Photo',
        module: 'Gallery',
        details: newItem.title,
      })
      showToast('New photo published live to /gallery!')
    }

    setModalOpen(false)
    setEditingItem(null)
  }

  return (
    <div className="space-y-6">
      <ReadOnlyNotice perm={perm} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#141c16]">Manage Gallery</h2>
          <p className="mt-1 text-xs text-[#68736a]">
            Tambah, edit, atau sembunyikan foto properti — perubahan langsung muncul di halaman publik <code>/gallery</code>.
          </p>
        </div>
        <Link
          href="/gallery"
          target="_blank"
          className="inline-flex h-9 items-center gap-1.5 rounded border border-[#cdd8c9] bg-white px-3.5 text-xs font-semibold text-[#145627] hover:border-[#1e7a38]"
        >
          <span>Preview /gallery</span>
          <ExternalLink size={13} />
        </Link>
      </div>

      <DataTable
        data={gallery}
        columns={columns}
        searchPlaceholder="Search by photo title, category, or credit..."
        onToggleVisibility={perm.canToggleVisibility ? handleToggleVisibility : undefined}
        onEdit={perm.canEdit ? handleEdit : undefined}
        onDelete={perm.canDelete ? (item) => setDeletingItem(item) : undefined}
        onAddNew={
          perm.canCreate
            ? () => {
                setEditingItem(null)
                setFormData({
                  fullName: 'PT Halla Mohana Media',
                  phone: '+62 761 741 5999',
                  email: 'info@hallamohana.co.id',
                  title: '',
                  image: '/images/New-Asset/Hotel/Pool.png',
                  category: 'fox-hotel',
                  visibility: true,
                })
                setModalOpen(true)
              }
            : undefined
        }
        addNewLabel="Add Gallery Photo"
      />

      <ModalDialog
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit Gallery Photo' : 'Add Gallery Photo'}
        subtitle="Pilih gambar dari Media Library atau unggah langsung dari komputer."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Photo Title <span className="text-[#d92d52]">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
                placeholder="e.g. FOX Hotel Sunset Pool"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Gallery Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
              >
                <option value="fox-hotel">FOX HARRIS Hotel</option>
                <option value="pekanbaruxchange">PekanbaruXchange</option>
                <option value="events">Events &amp; Culinary</option>
              </select>
            </div>
          </div>

          <MediaPickerField
            label="Photo Asset"
            value={formData.image}
            onChange={(url) => setFormData({ ...formData, image: url })}
            required
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Credit / Photographer
              </label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Phone
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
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
              Save Photo
            </button>
          </div>
        </form>
      </ModalDialog>

      <ConfirmDialog
        isOpen={Boolean(deletingItem)}
        title="Delete Gallery Photo?"
        message={`Remove "${deletingItem?.title}" from CMS and public gallery?`}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeletingItem(null)}
      />
    </div>
  )
}
