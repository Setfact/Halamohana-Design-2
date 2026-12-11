'use client'

import { useState } from 'react'
import { ArrowUp, ArrowDown, ExternalLink } from 'lucide-react'
import {
  useCMSState,
  initialPages,
  appendActivityLog,
  useModulePermission,
} from '@/lib/cms-store'
import type { PageAdminItem } from '@/lib/cms-types'
import DataTable, { Column } from '@/components/admin/data-table'
import ModalDialog from '@/components/admin/modal-dialog'
import ConfirmDialog from '@/components/admin/confirm-dialog'
import { useToast } from '@/components/admin/toast-context'
import { NoViewAccessState, ReadOnlyNotice } from '@/components/admin/permission-banner'

export default function PageAdministration() {
  const perm = useModulePermission('Page Navigation')
  const { showToast } = useToast()

  const [pages, setPages] = useCMSState<PageAdminItem[]>('pages', initialPages)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingPage, setEditingPage] = useState<PageAdminItem | null>(null)
  const [deletingPage, setDeletingPage] = useState<PageAdminItem | null>(null)
  const [formData, setFormData] = useState<{
    title: string
    titleId: string
    navigation: string
    visibility: boolean
  }>({
    title: '',
    titleId: '',
    navigation: '/',
    visibility: true,
  })

  if (!perm.canView) {
    return <NoViewAccessState moduleName="Page Navigation" />
  }

  const columns: Column<PageAdminItem>[] = [
    {
      key: 'no',
      label: 'Order',
      sortable: true,
      render: (_, idx) => <span className="font-mono text-[#68736a]">{idx}</span>,
    },
    {
      key: 'title',
      label: 'Menu Label (EN / ID)',
      sortable: true,
      render: (item) => (
        <div>
          <span className="font-bold text-[#141c16]">{item.title}</span>
          {item.titleId && (
            <span className="ml-2 rounded bg-[#edf3ea] px-1.5 py-0.5 text-[10px] font-semibold text-[#145627]">
              ID: {item.titleId}
            </span>
          )}
        </div>
      ),
    },
    {
      key: 'navigation',
      label: 'Destination Route',
      sortable: true,
      render: (item) => (
        <a
          href={item.navigation}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-xs text-[#1e7a38] hover:text-[#d92d52] hover:underline"
        >
          <span>{item.navigation}</span>
          <ExternalLink size={11} />
        </a>
      ),
    },
    {
      key: 'updated',
      label: 'Updated',
      sortable: true,
      render: (item) => <span className="text-[#68736a]">{item.updated}</span>,
    },
  ]

  const handleToggleVisibility = (item: PageAdminItem) => {
    if (!perm.canToggleVisibility) return
    const nextVis = !item.visibility
    setPages(
      pages.map((p) =>
        p.id === item.id
          ? { ...p, visibility: nextVis, updated: new Date().toISOString().slice(0, 10) }
          : p
      )
    )
    appendActivityLog({
      action: nextVis ? 'Shown Navigation Menu' : 'Hidden Navigation Menu',
      module: 'Page Navigation',
      details: `${item.title} (${item.navigation})`,
    })
    showToast(`Menu "${item.title}" ${nextVis ? 'shown' : 'hidden'} in public Navbar.`, 'info')
  }

  const handleEdit = (item: PageAdminItem) => {
    setEditingPage(item)
    setFormData({
      title: item.title,
      titleId: item.titleId || item.title,
      navigation: item.navigation,
      visibility: item.visibility,
    })
    setModalOpen(true)
  }

  const confirmDelete = () => {
    if (!deletingPage) return
    setPages(
      pages
        .filter((p) => p.id !== deletingPage.id)
        .map((p, i) => ({ ...p, order: i + 1, no: i + 1 }))
    )
    appendActivityLog({
      action: 'Deleted Navigation Menu',
      module: 'Page Navigation',
      status: 'warning',
      details: deletingPage.title,
    })
    showToast(`Removed menu "${deletingPage.title}".`, 'info')
    setDeletingPage(null)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim() || !formData.navigation.trim()) return

    const now = new Date().toISOString().slice(0, 10)

    if (editingPage) {
      setPages(
        pages.map((p) =>
          p.id === editingPage.id
            ? {
                ...p,
                title: formData.title.trim(),
                titleId: formData.titleId.trim() || formData.title.trim(),
                navigation: formData.navigation.trim(),
                updated: now,
              }
            : p
        )
      )
      appendActivityLog({
        action: 'Updated Navigation Menu',
        module: 'Page Navigation',
        details: `${formData.title} -> ${formData.navigation}`,
      })
      showToast('Navigation menu updated and synced to public Navbar.')
    } else {
      const newPage: PageAdminItem = {
        id: `page-${Date.now()}`,
        no: pages.length + 1,
        title: formData.title.trim(),
        titleId: formData.titleId.trim() || formData.title.trim(),
        navigation: formData.navigation.trim(),
        createdTime: now,
        updated: now,
        visibility: true,
        order: pages.length + 1,
      }
      setPages([...pages, newPage])
      appendActivityLog({
        action: 'Added Navigation Menu',
        module: 'Page Navigation',
        details: `${newPage.title} -> ${newPage.navigation}`,
      })
      showToast('New menu item added to public Navbar!')
    }

    setModalOpen(false)
    setEditingPage(null)
  }

  const moveOrder = (index: number, direction: 'up' | 'down') => {
    if (!perm.canEdit) return
    if (direction === 'up' && index === 0) return
    if (direction === 'down' && index === pages.length - 1) return

    const next = [...pages]
    const targetIdx = direction === 'up' ? index - 1 : index + 1
    const temp = next[index]
    next[index] = next[targetIdx]
    next[targetIdx] = temp

    setPages(next.map((p, i) => ({ ...p, order: i + 1, no: i + 1 })))
    showToast('Navbar menu order updated live.', 'info')
  }

  return (
    <div className="space-y-6">
      <ReadOnlyNotice perm={perm} />

      <div>
        <h2 className="font-serif text-2xl font-bold text-[#141c16]">Page Navigation</h2>
        <p className="mt-1 text-xs text-[#68736a]">
          Ubah urutan, label EN/ID, atau visibilitas menu — perubahan langsung tampil pada Navbar website publik.
        </p>
      </div>

      <DataTable
        data={pages}
        columns={columns}
        searchPlaceholder="Search page title or URL..."
        onToggleVisibility={perm.canToggleVisibility ? handleToggleVisibility : undefined}
        onEdit={perm.canEdit ? handleEdit : undefined}
        onDelete={perm.canDelete ? (item) => setDeletingPage(item) : undefined}
        onAddNew={
          perm.canCreate
            ? () => {
                setEditingPage(null)
                setFormData({ title: '', titleId: '', navigation: '/', visibility: true })
                setModalOpen(true)
              }
            : undefined
        }
        addNewLabel="Add Menu Item"
        extraActions={
          perm.canEdit
            ? (item) => {
                const index = pages.findIndex((p) => p.id === item.id)
                return (
                  <span className="mr-1 inline-flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => moveOrder(index, 'up')}
                      disabled={index === 0}
                      className="rounded p-1 text-[#434d45] hover:bg-[#e8f4eb] disabled:opacity-30"
                      title="Move Up"
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveOrder(index, 'down')}
                      disabled={index === pages.length - 1}
                      className="rounded p-1 text-[#434d45] hover:bg-[#e8f4eb] disabled:opacity-30"
                      title="Move Down"
                    >
                      <ArrowDown size={13} />
                    </button>
                  </span>
                )
              }
            : undefined
        }
      />

      <ModalDialog
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingPage ? 'Edit Navigation Menu' : 'Add Navigation Menu'}
        subtitle="Atur label bahasa Inggris & Indonesia serta rute tujuan Navbar."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Title (English) <span className="text-[#d92d52]">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
                placeholder="e.g. Properties"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Title (Indonesian)
              </label>
              <input
                type="text"
                value={formData.titleId}
                onChange={(e) => setFormData({ ...formData, titleId: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
                placeholder="e.g. Properti"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Navigation Route / URL <span className="text-[#d92d52]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.navigation}
              onChange={(e) => setFormData({ ...formData, navigation: e.target.value })}
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 font-mono text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
              placeholder="/about atau https://..."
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
              Save Menu Item
            </button>
          </div>
        </form>
      </ModalDialog>

      <ConfirmDialog
        isOpen={Boolean(deletingPage)}
        title="Delete Navigation Menu?"
        message={`Remove "${deletingPage?.title}" from the public Navbar?`}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeletingPage(null)}
      />
    </div>
  )
}
