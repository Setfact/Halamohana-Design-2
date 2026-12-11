'use client'

import { useState } from 'react'
import {
  Plus,
  Play,
  Image as ImageIcon,
  CheckSquare,
  Square,
  Eye,
  EyeOff,
  Trash2,
  Edit2,
} from 'lucide-react'
import {
  useCMSState,
  initialBanners,
  appendActivityLog,
  useModulePermission,
} from '@/lib/cms-store'
import type { BannerItem } from '@/lib/cms-types'
import ModalDialog from '@/components/admin/modal-dialog'
import ConfirmDialog from '@/components/admin/confirm-dialog'
import MediaPickerField from '@/components/admin/media-picker-field'
import { useToast } from '@/components/admin/toast-context'
import { NoViewAccessState, ReadOnlyNotice } from '@/components/admin/permission-banner'

export default function BannerManagementPage() {
  const perm = useModulePermission('Banners')
  const { showToast } = useToast()

  const [banners, setBanners] = useCMSState<BannerItem[]>('banners', initialBanners)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editingBanner, setEditingBanner] = useState<BannerItem | null>(null)
  const [deletingTarget, setDeletingTarget] = useState<'bulk' | BannerItem | null>(null)

  const [formData, setFormData] = useState<{
    title: string
    subtitle: string
    mediaType: 'image' | 'video'
    mediaUrl: string
    targetUrl: string
    ctaText: string
    order: number
    visibility: boolean
  }>({
    title: '',
    subtitle: '',
    mediaType: 'image',
    mediaUrl: '/images/hotel/overview-facade-landscape.jpg',
    targetUrl: '/properties',
    ctaText: 'View Properties',
    order: 1,
    visibility: true,
  })

  if (!perm.canView) {
    return <NoViewAccessState moduleName="Banners" />
  }

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const selectAll = () => {
    setSelectedIds(selectedIds.length === banners.length ? [] : banners.map((b) => b.id))
  }

  const handleBulkVisibility = (visible: boolean) => {
    if (selectedIds.length === 0 || !perm.canToggleVisibility) return
    const now = new Date().toISOString().slice(0, 10)
    setBanners(
      banners.map((b) =>
        selectedIds.includes(b.id) ? { ...b, visibility: visible, updated: now } : b
      )
    )
    appendActivityLog({
      action: visible ? 'Bulk Published Banners' : 'Bulk Hidden Banners',
      module: 'Banners',
      details: `Updated ${selectedIds.length} banner slides.`,
    })
    showToast(`${selectedIds.length} banner slides ${visible ? 'published' : 'hidden'}.`, 'info')
    setSelectedIds([])
  }

  const confirmDelete = () => {
    if (!deletingTarget) return
    if (deletingTarget === 'bulk') {
      const count = selectedIds.length
      setBanners(banners.filter((b) => !selectedIds.includes(b.id)))
      appendActivityLog({
        action: 'Bulk Deleted Banners',
        module: 'Banners',
        status: 'warning',
        details: `Deleted ${count} selected banners.`,
      })
      showToast(`Deleted ${count} selected banners.`, 'info')
      setSelectedIds([])
    } else {
      setBanners(banners.filter((b) => b.id !== deletingTarget.id))
      appendActivityLog({
        action: 'Deleted Banner Slide',
        module: 'Banners',
        status: 'warning',
        details: deletingTarget.title,
      })
      showToast(`Deleted "${deletingTarget.title}".`, 'info')
    }
    setDeletingTarget(null)
  }

  const toggleSingleVisibility = (id: string) => {
    if (!perm.canToggleVisibility) return
    const now = new Date().toISOString().slice(0, 10)
    setBanners(
      banners.map((b) => (b.id === id ? { ...b, visibility: !b.visibility, updated: now } : b))
    )
    showToast('Banner visibility updated.', 'info')
  }

  const handleSaveBanner = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim() || !formData.mediaUrl.trim()) return

    const now = new Date().toISOString().slice(0, 10)

    if (editingBanner) {
      setBanners(
        banners.map((b) =>
          b.id === editingBanner.id
            ? {
                ...b,
                ...formData,
                title: formData.title.trim(),
                updated: now,
              }
            : b
        )
      )
      appendActivityLog({
        action: 'Updated Banner Slide',
        module: 'Banners',
        details: formData.title,
      })
      showToast('Banner slide updated.')
    } else {
      const newBanner: BannerItem = {
        id: `bnr-${Date.now()}`,
        title: formData.title.trim(),
        subtitle: formData.subtitle.trim(),
        mediaType: formData.mediaType,
        mediaUrl: formData.mediaUrl.trim(),
        targetUrl: formData.targetUrl.trim() || '/properties',
        ctaText: formData.ctaText.trim() || 'View Properties',
        order: formData.order || banners.length + 1,
        visibility: formData.visibility,
        createdTime: now,
        updated: now,
      }
      setBanners([...banners, newBanner])
      appendActivityLog({
        action: 'Added Banner Slide',
        module: 'Banners',
        details: newBanner.title,
      })
      showToast('New banner slide created!')
    }

    setModalOpen(false)
    setEditingBanner(null)
  }

  return (
    <div className="space-y-6">
      <ReadOnlyNotice perm={perm} />

      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#141c16]">Banner Management</h2>
          <p className="mt-1 text-xs text-[#68736a]">
            Atur banner hero, visual showcase, tautan CTA, dan kontrol publikasi massal.
          </p>
        </div>

        {perm.canCreate && (
          <button
            type="button"
            onClick={() => {
              setEditingBanner(null)
              setFormData({
                title: '',
                subtitle: '',
                mediaType: 'image',
                mediaUrl: '/images/hotel/overview-facade-landscape.jpg',
                targetUrl: '/properties',
                ctaText: 'View Properties',
                order: banners.length + 1,
                visibility: true,
              })
              setModalOpen(true)
            }}
            className="flex h-9 items-center gap-1.5 rounded bg-[#1e7a38] px-4 text-xs font-semibold text-white hover:bg-[#145627] transition-colors"
          >
            <Plus size={14} />
            <span>Add Banner Slide</span>
          </button>
        )}
      </div>

      {/* Combined Bulk Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-[#dce4da] bg-white p-3 shadow-xs">
        <button
          type="button"
          onClick={selectAll}
          className="flex items-center gap-1.5 text-xs font-semibold text-[#434d45] hover:text-[#145627]"
        >
          {selectedIds.length === banners.length && banners.length > 0 ? (
            <CheckSquare size={16} className="text-[#1e7a38]" />
          ) : (
            <Square size={16} className="text-[#68736a]" />
          )}
          <span>Select All ({selectedIds.length} selected)</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {perm.canToggleVisibility && (
            <>
              <button
                type="button"
                onClick={() => handleBulkVisibility(true)}
                disabled={selectedIds.length === 0}
                className="flex h-8 items-center gap-1 rounded border border-[#b9dec3] bg-[#e8f4eb] px-3 text-xs font-semibold text-[#145627] hover:bg-[#d7ecd9] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Eye size={13} />
                <span>Publish</span>
              </button>
              <button
                type="button"
                onClick={() => handleBulkVisibility(false)}
                disabled={selectedIds.length === 0}
                className="flex h-8 items-center gap-1 rounded border border-amber-300 bg-amber-50 px-3 text-xs font-semibold text-amber-800 hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <EyeOff size={13} />
                <span>Hide</span>
              </button>
            </>
          )}
          {perm.canDelete && (
            <button
              type="button"
              onClick={() => setDeletingTarget('bulk')}
              disabled={selectedIds.length === 0}
              className="flex h-8 items-center gap-1 rounded border border-[#f4c7d0] bg-[#fdf1f3] px-3 text-xs font-semibold text-[#b01e3f] hover:bg-[#fae2e7] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 size={13} />
              <span>Delete Selected</span>
            </button>
          )}
        </div>
      </div>

      {/* Banners Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {banners.map((b) => (
          <div
            key={b.id}
            className={`flex flex-col overflow-hidden rounded border bg-white shadow-xs transition-all ${
              selectedIds.includes(b.id)
                ? 'border-[#1e7a38] ring-2 ring-[#1e7a38]/20'
                : 'border-[#dce4da] hover:border-[#1e7a38]'
            }`}
          >
            <div className="relative aspect-video overflow-hidden bg-[#132217]">
              {b.mediaType === 'video' ? (
                <video
                  src={b.mediaUrl}
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="h-full w-full object-cover opacity-85"
                />
              ) : (
                <img src={b.mediaUrl} alt={b.title} className="h-full w-full object-cover" />
              )}

              <button
                type="button"
                onClick={() => toggleSelect(b.id)}
                className="absolute left-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded bg-black/60 text-white hover:bg-black/80"
                aria-label={`Select ${b.title}`}
              >
                {selectedIds.includes(b.id) ? (
                  <CheckSquare size={15} className="text-[#9be0ad]" />
                ) : (
                  <Square size={15} className="text-white/80" />
                )}
              </button>

              <span className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded bg-black/65 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                {b.mediaType === 'video' ? <Play size={10} /> : <ImageIcon size={10} />}
                <span>{b.mediaType}</span>
              </span>

              <span className="absolute bottom-2.5 left-2.5 rounded bg-[#1e7a38] px-2 py-0.5 text-[10px] font-bold text-white">
                Order #{b.order}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#141c16]">{b.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#434d45]">
                  {b.subtitle}
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs">
                  <span className="font-semibold text-[#1e7a38]">CTA:</span>
                  <span className="rounded bg-[#f1f5ef] px-2 py-0.5 text-[11px] text-[#141c16]">
                    {b.ctaText} &rarr; {b.targetUrl}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#eef2ec] pt-3">
                <button
                  type="button"
                  disabled={!perm.canToggleVisibility}
                  onClick={() => toggleSingleVisibility(b.id)}
                  className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all disabled:opacity-60 ${
                    b.visibility
                      ? 'bg-[#e8f4eb] text-[#145627]'
                      : 'bg-[#fdf1f3] text-[#b01e3f]'
                  }`}
                >
                  {b.visibility ? <Eye size={12} /> : <EyeOff size={12} />}
                  <span>{b.visibility ? 'Published' : 'Hidden'}</span>
                </button>

                <div className="flex items-center gap-1">
                  {perm.canEdit && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingBanner(b)
                        setFormData({ ...b })
                        setModalOpen(true)
                      }}
                      className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f4eb] hover:text-[#145627]"
                      title="Edit Banner"
                    >
                      <Edit2 size={14} />
                    </button>
                  )}
                  {perm.canDelete && (
                    <button
                      type="button"
                      onClick={() => setDeletingTarget(b)}
                      className="rounded p-1.5 text-[#d92d52] hover:bg-[#fdf1f3]"
                      title="Delete Banner"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CRUD Modal */}
      <ModalDialog
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingBanner ? 'Edit Banner Slide' : 'Add Banner Slide'}
        subtitle="Pilih foto dari Media Library atau unggah gambar baru."
      >
        <form onSubmit={handleSaveBanner} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Banner Headline <span className="text-[#d92d52]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Subtitle / Description
            </label>
            <textarea
              rows={2}
              value={formData.subtitle}
              onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
              className="w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] p-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Media Type
              </label>
              <select
                value={formData.mediaType}
                onChange={(e) =>
                  setFormData({ ...formData, mediaType: e.target.value as 'image' | 'video' })
                }
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
              >
                <option value="image">Still Image</option>
                <option value="video">MP4 Video</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Display Order
              </label>
              <input
                type="number"
                min={1}
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
              />
            </div>
          </div>

          {formData.mediaType === 'image' ? (
            <MediaPickerField
              label="Banner Image"
              value={formData.mediaUrl}
              onChange={(url) => setFormData({ ...formData, mediaUrl: url })}
              required
            />
          ) : (
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Video URL / Path <span className="text-[#d92d52]">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.mediaUrl}
                onChange={(e) => setFormData({ ...formData, mediaUrl: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
                placeholder="/videos/... atau https://..."
              />
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                CTA Button Text
              </label>
              <input
                type="text"
                value={formData.ctaText}
                onChange={(e) => setFormData({ ...formData, ctaText: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Target Navigation URL
              </label>
              <input
                type="text"
                value={formData.targetUrl}
                onChange={(e) => setFormData({ ...formData, targetUrl: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 font-mono text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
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
              Save Banner Slide
            </button>
          </div>
        </form>
      </ModalDialog>

      <ConfirmDialog
        isOpen={Boolean(deletingTarget)}
        title={deletingTarget === 'bulk' ? 'Delete Selected Banners?' : 'Delete Banner Slide?'}
        message={
          deletingTarget === 'bulk'
            ? `Delete ${selectedIds.length} selected banner slides permanently?`
            : `Delete banner "${deletingTarget?.title}"?`
        }
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeletingTarget(null)}
      />
    </div>
  )
}
