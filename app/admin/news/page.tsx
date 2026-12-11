'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Save, ExternalLink, Calendar, Globe } from 'lucide-react'
import {
  useCMSState,
  initialNews,
  initialUserProfile,
  appendActivityLog,
  useModulePermission,
} from '@/lib/cms-store'
import type { CMSNewsCategory, NewsItem, UserProfile } from '@/lib/cms-types'
import DataTable, { Column } from '@/components/admin/data-table'
import RichTextEditor from '@/components/admin/rich-text-editor'
import MediaPickerField from '@/components/admin/media-picker-field'
import ConfirmDialog from '@/components/admin/confirm-dialog'
import { useToast } from '@/components/admin/toast-context'
import { NoViewAccessState, ReadOnlyNotice } from '@/components/admin/permission-banner'

const CATEGORY_LABELS: Record<CMSNewsCategory, string> = {
  corporate: 'Corporate',
  pekanbaruxchange: 'PekanbaruXchange',
  'fox-hotel': 'FOX Hotel',
}

export default function NewsManagementPage() {
  const perm = useModulePermission('News & Media')
  const { showToast } = useToast()

  const [newsList, setNewsList] = useCMSState<NewsItem[]>('news', initialNews)
  const [profile] = useCMSState<UserProfile>('user_profile', initialUserProfile)

  const [viewMode, setViewMode] = useState<'list' | 'create' | 'edit'>('list')
  const [editingItem, setEditingItem] = useState<NewsItem | null>(null)
  const [deletingItem, setDeletingItem] = useState<NewsItem | null>(null)
  const [slugTouched, setSlugTouched] = useState(false)

  const [formData, setFormData] = useState<{
    title: string
    url: string
    category: CMSNewsCategory
    location: string
    date: string
    excerpt: string
    description: string
    thumbnail: string
    visibility: boolean
  }>({
    title: '',
    url: '',
    category: 'corporate',
    location: 'Pekanbaru',
    date: new Date().toISOString().slice(0, 10),
    excerpt: '',
    description: '',
    thumbnail: '/images/news/news-wbs-governance.jpg',
    visibility: true,
  })

  if (!perm.canView) {
    return <NoViewAccessState moduleName="News & Media" />
  }

  const handleTitleChange = (val: string) => {
    const slug = val
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '')
    setFormData((prev) => ({
      ...prev,
      title: val,
      url: !slugTouched && viewMode === 'create' ? slug : prev.url,
    }))
  }

  const columns: Column<NewsItem>[] = [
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
      label: 'Article',
      sortable: true,
      render: (item) => (
        <div className="flex items-center gap-3">
          <img
            src={item.thumbnail}
            alt=""
            className="h-10 w-14 shrink-0 rounded border border-[#dce4da] object-cover"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="line-clamp-1 font-bold text-[#141c16]">{item.title}</p>
              <span className="shrink-0 rounded bg-[#edf3ea] px-1.5 py-0.5 text-[10px] font-semibold text-[#145627]">
                {CATEGORY_LABELS[item.category] ?? item.category}
              </span>
            </div>
            <p className="line-clamp-1 text-[11px] text-[#68736a]">{item.excerpt}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'url',
      label: 'Slug',
      sortable: true,
      render: (item) => (
        <Link
          href={`/news/${item.url}`}
          target="_blank"
          className="inline-flex items-center gap-1 font-mono text-xs text-[#1e7a38] hover:text-[#d92d52] hover:underline"
        >
          <span>/news/{item.url}</span>
          <ExternalLink size={11} />
        </Link>
      ),
    },
    {
      key: 'updated',
      label: 'Updated',
      sortable: true,
      render: (item) => <span className="text-[#68736a]">{item.updated}</span>,
    },
  ]

  const handleToggleVisibility = (item: NewsItem) => {
    if (!perm.canToggleVisibility) return
    const nextVis = !item.visibility
    setNewsList(
      newsList.map((n) =>
        n.id === item.id
          ? { ...n, visibility: nextVis, updated: new Date().toISOString().slice(0, 10) }
          : n
      )
    )
    appendActivityLog({
      action: nextVis ? 'Published News Article' : 'Hidden News Article',
      module: 'News & Media',
      details: item.title,
    })
    showToast(`"${item.title}" ${nextVis ? 'is now live on /news' : 'hidden from /news'}.`, 'info')
  }

  const handleEdit = (item: NewsItem) => {
    setEditingItem(item)
    setSlugTouched(true)
    setFormData({
      title: item.title,
      url: item.url,
      category: item.category || 'corporate',
      location: item.location || 'Pekanbaru',
      date: item.date,
      excerpt: item.excerpt,
      description: item.description,
      thumbnail: item.thumbnail,
      visibility: item.visibility,
    })
    setViewMode('edit')
  }

  const confirmDelete = () => {
    if (!deletingItem) return
    setNewsList(newsList.filter((n) => n.id !== deletingItem.id))
    appendActivityLog({
      action: 'Deleted News Article',
      module: 'News & Media',
      status: 'warning',
      details: deletingItem.title,
    })
    showToast(`Deleted "${deletingItem.title}".`, 'info')
    setDeletingItem(null)
  }

  const handleAddNew = () => {
    setEditingItem(null)
    setSlugTouched(false)
    setFormData({
      title: '',
      url: '',
      category: 'corporate',
      location: 'Pekanbaru',
      date: new Date().toISOString().slice(0, 10),
      excerpt: '',
      description: '<p>Tulis isi berita korporasi di sini...</p>',
      thumbnail: '/images/news/news-wbs-governance.jpg',
      visibility: true,
    })
    setViewMode('create')
  }

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim() || !formData.url.trim()) return

    const cleanSlug = formData.url
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/(^-|-$)+/g, '')
    const now = new Date().toISOString().slice(0, 10)

    if (viewMode === 'edit' && editingItem) {
      setNewsList(
        newsList.map((n) =>
          n.id === editingItem.id
            ? {
                ...n,
                ...formData,
                url: cleanSlug,
                updated: now,
              }
            : n
        )
      )
      appendActivityLog({
        action: 'Updated News Article',
        module: 'News & Media',
        details: formData.title,
      })
      showToast('News article updated and synced live to /news.')
    } else {
      const newItem: NewsItem = {
        id: `news-${Date.now()}`,
        no: newsList.length + 1,
        title: formData.title.trim(),
        url: cleanSlug,
        category: formData.category,
        location: formData.location.trim() || 'Pekanbaru',
        date: formData.date,
        excerpt: formData.excerpt.trim() || formData.title.trim(),
        description: formData.description,
        thumbnail: formData.thumbnail || '/images/news/news-wbs-governance.jpg',
        createTime: now,
        updated: now,
        visibility: formData.visibility,
        author: profile.fullName,
      }
      setNewsList([newItem, ...newsList])
      appendActivityLog({
        action: 'Published News Article',
        module: 'News & Media',
        details: `${newItem.title} (/news/${newItem.url})`,
      })
      showToast('News article published live to /news!')
    }

    setViewMode('list')
    setEditingItem(null)
  }

  return (
    <div className="space-y-6">
      <ReadOnlyNotice perm={perm} />

      {viewMode === 'list' && (
        <>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#141c16]">Manage News</h2>
              <p className="mt-1 text-xs text-[#68736a]">
                Buat, edit, dan publikasikan siaran pers atau berita korporasi — artikel baru langsung tampil di halaman publik <code>/news</code>.
              </p>
            </div>
            <Link
              href="/news"
              target="_blank"
              className="inline-flex h-9 items-center gap-1.5 rounded border border-[#cdd8c9] bg-white px-3.5 text-xs font-semibold text-[#145627] hover:border-[#1e7a38]"
            >
              <span>Preview /news</span>
              <ExternalLink size={13} />
            </Link>
          </div>

          <DataTable
            data={newsList}
            columns={columns}
            searchPlaceholder="Search news by title, slug, category, or author..."
            onToggleVisibility={perm.canToggleVisibility ? handleToggleVisibility : undefined}
            onEdit={perm.canEdit ? handleEdit : undefined}
            onDelete={perm.canDelete ? (item) => setDeletingItem(item) : undefined}
            onAddNew={perm.canCreate ? handleAddNew : undefined}
            addNewLabel="Create News"
          />
        </>
      )}

      {viewMode !== 'list' && (
        <form onSubmit={handleSaveForm} className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dce4da] pb-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className="flex h-8 w-8 items-center justify-center rounded border border-[#cdd8c9] bg-white text-[#434d45] hover:border-[#1e7a38] hover:text-[#145627]"
              >
                <ArrowLeft size={16} />
              </button>
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#141c16]">
                  {viewMode === 'edit' ? 'Edit News Article' : 'Create New Article'}
                </h2>
                <p className="text-xs text-[#68736a]">
                  Rich text editor dengan Media Picker dan pratinjau langsung di website publik.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className="rounded border border-[#cdd8c9] bg-white px-4 py-2 text-xs font-semibold text-[#434d45] hover:bg-[#f1f5ef]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-1.5 rounded bg-[#1e7a38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#145627] transition-colors"
              >
                <Save size={14} />
                <span>{viewMode === 'edit' ? 'Update Article' : 'Publish Article'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-6 rounded border border-[#dce4da] bg-white p-6 shadow-xs">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="md:col-span-2">
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                  Article Title <span className="text-[#d92d52]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="h-10 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-sm font-semibold text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
                  placeholder="e.g. PekanbaruXchange Hosts Annual Culinary Festival"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#26332a]">
                  <Calendar size={13} className="text-[#1e7a38]" />
                  <span>Publication Date</span>
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="h-10 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#26332a]">
                  <Globe size={13} className="text-[#1e7a38]" />
                  <span>URL Slug</span>
                </label>
                <div className="flex items-center rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 focus-within:border-[#1e7a38] focus-within:bg-white">
                  <span className="mr-1 font-mono text-xs text-[#68736a]">/news/</span>
                  <input
                    type="text"
                    required
                    value={formData.url}
                    onChange={(e) => {
                      setSlugTouched(true)
                      setFormData({ ...formData, url: e.target.value })
                    }}
                    className="h-10 flex-1 bg-transparent font-mono text-xs text-[#141c16] focus:outline-none"
                    placeholder="article-url-slug"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value as CMSNewsCategory })
                  }
                  className="h-10 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
                >
                  <option value="corporate">Corporate</option>
                  <option value="pekanbaruxchange">PekanbaruXchange</option>
                  <option value="fox-hotel">FOX HARRIS Hotel</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                  Location Tag
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="h-10 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
                  placeholder="Pekanbaru / Jakarta"
                />
              </div>
            </div>

            <MediaPickerField
              label="Featured Thumbnail"
              value={formData.thumbnail}
              onChange={(url) => setFormData({ ...formData, thumbnail: url })}
              required
              helperText="Pilih dari Media Library, unggah file lokal, atau masukkan URL/path gambar."
            />

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Article Excerpt / Summary
              </label>
              <textarea
                rows={2}
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                className="w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] p-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
                placeholder="Ringkasan singkat 1-2 kalimat untuk kartu daftar berita..."
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Article Body (Rich Text Editor)
              </label>
              <RichTextEditor
                value={formData.description}
                onChange={(val) => setFormData({ ...formData, description: val })}
                placeholder="Tulis konten berita secara lengkap..."
                minHeight="340px"
              />
            </div>

            <div className="flex items-center gap-2 border-t border-[#eef2ec] pt-3">
              <input
                type="checkbox"
                id="newsVisCheck"
                checked={formData.visibility}
                onChange={(e) => setFormData({ ...formData, visibility: e.target.checked })}
                className="accent-[#1e7a38]"
              />
              <label htmlFor="newsVisCheck" className="cursor-pointer text-xs font-semibold text-[#141c16]">
                Publish immediately and show on public /news page
              </label>
            </div>
          </div>
        </form>
      )}

      <ConfirmDialog
        isOpen={Boolean(deletingItem)}
        title="Delete News Article?"
        message={`Delete "${deletingItem?.title}"? It will also be removed from the public /news feed.`}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeletingItem(null)}
      />
    </div>
  )
}
