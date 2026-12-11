'use client'

import { useMemo, useRef, useState } from 'react'
import {
  Image as ImageIcon,
  FileText,
  Upload,
  Copy,
  Check,
  Sliders,
  Trash2,
  ExternalLink,
  Folder,
  User,
  Clock,
  Search,
} from 'lucide-react'
import {
  useCMSState,
  initialMediaImages,
  initialMediaDocuments,
  initialUserProfile,
  appendActivityLog,
  formatLocalTimestamp,
  useModulePermission,
} from '@/lib/cms-store'
import type { MediaImage, MediaDocument, UserProfile } from '@/lib/cms-types'
import ModalDialog from '@/components/admin/modal-dialog'
import ConfirmDialog from '@/components/admin/confirm-dialog'
import { compressImageToDataUrl } from '@/components/admin/media-picker-field'
import { useToast } from '@/components/admin/toast-context'
import { NoViewAccessState, ReadOnlyNotice } from '@/components/admin/permission-banner'

export default function MediaLibraryPage() {
  const perm = useModulePermission('Media Library')
  const { showToast } = useToast()

  const [activeTab, setActiveTab] = useState<'images' | 'documents'>('images')
  const [search, setSearch] = useState('')
  const [images, setImages] = useCMSState<MediaImage[]>('media_images', initialMediaImages)
  const [documents, setDocuments] = useCMSState<MediaDocument[]>(
    'media_documents',
    initialMediaDocuments
  )
  const [profile] = useCMSState<UserProfile>('user_profile', initialUserProfile)

  const [uploadImageModal, setUploadImageModal] = useState(false)
  const [uploadDocModal, setUploadDocModal] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [deletingTarget, setDeletingTarget] = useState<{
    kind: 'image' | 'doc'
    id: string
    name: string
  } | null>(null)
  const [dragging, setDragging] = useState(false)
  const [uploadingFile, setUploadingFile] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [imageForm, setImageForm] = useState({
    name: '',
    url: '',
    directory: '/images/properties/',
    size: '—',
    dimensions: '—',
    connectToCarousel: false,
  })

  const [docForm, setDocForm] = useState({
    name: '',
    url: '',
    directory: '/docs/governance/',
    fileType: 'PDF Document',
  })

  const filteredImages = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return images
    return images.filter(
      (img) =>
        img.name.toLowerCase().includes(q) ||
        img.directory.toLowerCase().includes(q) ||
        img.uploadedBy.toLowerCase().includes(q)
    )
  }, [images, search])

  const filteredDocs = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return documents
    return documents.filter(
      (doc) =>
        doc.name.toLowerCase().includes(q) ||
        doc.directory.toLowerCase().includes(q) ||
        doc.fileType.toLowerCase().includes(q)
    )
  }, [documents, search])

  if (!perm.canView) {
    return <NoViewAccessState moduleName="Media Library" />
  }

  const copyToClipboard = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      showToast('Asset path copied to clipboard.', 'info')
      window.setTimeout(() => setCopiedId(null), 2000)
    } catch {
      showToast('Clipboard access unavailable.', 'warning')
    }
  }

  const handleLocalFilePick = async (file: File | null | undefined) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      showToast('Please select an image file (JPG, PNG, WebP).', 'error')
      return
    }
    setUploadingFile(true)
    try {
      const { dataUrl, width, height, sizeLabel } = await compressImageToDataUrl(file)
      setImageForm((prev) => ({
        ...prev,
        name: prev.name || file.name,
        url: dataUrl,
        size: sizeLabel,
        dimensions: `${width}x${height}`,
      }))
      showToast(`Image "${file.name}" prepared (${sizeLabel}, ${width}x${height}).`, 'info')
    } catch {
      showToast('Failed to read image file.', 'error')
    } finally {
      setUploadingFile(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleSaveImage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!imageForm.name.trim() || !imageForm.url.trim()) return

    const newImg: MediaImage = {
      id: `img-${Date.now()}`,
      name: imageForm.name.trim(),
      directory: imageForm.directory,
      url: imageForm.url.trim(),
      size: imageForm.size !== '—' ? imageForm.size : 'External',
      dimensions: imageForm.dimensions !== '—' ? imageForm.dimensions : 'Auto',
      uploadedBy: profile.fullName,
      uploadedAt: formatLocalTimestamp(),
      connectedToCarousel: imageForm.connectToCarousel,
    }

    setImages([newImg, ...images])
    appendActivityLog({
      action: 'Uploaded Image Asset',
      module: 'Media Library',
      details: `${newImg.name} (${newImg.size})`,
    })
    showToast(`"${newImg.name}" added to Media Library!`)
    setUploadImageModal(false)
    setImageForm({
      name: '',
      url: '',
      directory: '/images/properties/',
      size: '—',
      dimensions: '—',
      connectToCarousel: false,
    })
  }

  const handleSaveDoc = (e: React.FormEvent) => {
    e.preventDefault()
    if (!docForm.name.trim() || !docForm.url.trim()) return

    const newDoc: MediaDocument = {
      id: `doc-${Date.now()}`,
      name: docForm.name.trim(),
      directory: docForm.directory,
      url: docForm.url.trim(),
      size: '1.5 MB',
      fileType: docForm.fileType,
      uploadedBy: profile.fullName,
      uploadedAt: formatLocalTimestamp(),
      downloadCount: 0,
    }

    setDocuments([newDoc, ...documents])
    appendActivityLog({
      action: 'Added Document Asset',
      module: 'Media Library',
      details: newDoc.name,
    })
    showToast(`Document "${newDoc.name}" added!`)
    setUploadDocModal(false)
    setDocForm({
      name: '',
      url: '',
      directory: '/docs/governance/',
      fileType: 'PDF Document',
    })
  }

  const confirmDelete = () => {
    if (!deletingTarget) return
    if (deletingTarget.kind === 'image') {
      setImages(images.filter((img) => img.id !== deletingTarget.id))
    } else {
      setDocuments(documents.filter((doc) => doc.id !== deletingTarget.id))
    }
    appendActivityLog({
      action: 'Deleted Media Asset',
      module: 'Media Library',
      status: 'warning',
      details: deletingTarget.name,
    })
    showToast(`Deleted "${deletingTarget.name}".`, 'info')
    setDeletingTarget(null)
  }

  const toggleCarouselConnection = (id: string) => {
    if (!perm.canToggleVisibility) return
    setImages(
      images.map((img) =>
        img.id === id ? { ...img, connectedToCarousel: !img.connectedToCarousel } : img
      )
    )
    showToast('Carousel connection status updated.', 'info')
  }

  return (
    <div className="space-y-6">
      <ReadOnlyNotice perm={perm} />

      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#141c16]">Media Library</h2>
          <p className="mt-1 text-xs text-[#68736a]">
            Unggah gambar drag-and-drop dari komputer atau kelola aset lokal yang otomatis tersedia di Image Picker semua modul CMS.
          </p>
        </div>

        {perm.canCreate &&
          (activeTab === 'images' ? (
            <button
              type="button"
              onClick={() => setUploadImageModal(true)}
              className="flex h-9 items-center gap-1.5 rounded bg-[#1e7a38] px-4 text-xs font-semibold text-white hover:bg-[#145627] transition-colors"
            >
              <Upload size={14} />
              <span>Upload Image</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setUploadDocModal(true)}
              className="flex h-9 items-center gap-1.5 rounded bg-[#1e7a38] px-4 text-xs font-semibold text-white hover:bg-[#145627] transition-colors"
            >
              <Upload size={14} />
              <span>Add Document</span>
            </button>
          ))}
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col gap-3 rounded border border-[#dce4da] bg-white px-4 py-2 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex">
          <button
            type="button"
            onClick={() => setActiveTab('images')}
            className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-semibold tracking-wide transition-all ${
              activeTab === 'images'
                ? 'border-[#1e7a38] text-[#145627]'
                : 'border-transparent text-[#68736a] hover:text-[#141c16]'
            }`}
          >
            <ImageIcon size={15} />
            <span>Image Library ({images.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('documents')}
            className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-semibold tracking-wide transition-all ${
              activeTab === 'documents'
                ? 'border-[#d92d52] text-[#b01e3f]'
                : 'border-transparent text-[#68736a] hover:text-[#141c16]'
            }`}
          >
            <FileText size={15} />
            <span>Document Library ({documents.length})</span>
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1e7a38]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter media assets..."
            className="h-8 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] pl-8 pr-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* TAB 1: IMAGES */}
      {activeTab === 'images' && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredImages.map((img) => (
            <div
              key={img.id}
              className="flex flex-col overflow-hidden rounded border border-[#dce4da] bg-white shadow-xs hover:border-[#1e7a38] transition-all"
            >
              <div className="group relative aspect-video overflow-hidden bg-[#f2f5f0]">
                <img
                  src={img.url}
                  alt={img.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <button
                  type="button"
                  disabled={!perm.canToggleVisibility}
                  onClick={() => toggleCarouselConnection(img.id)}
                  className={`absolute left-2 top-2 flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow transition-all ${
                    img.connectedToCarousel
                      ? 'bg-[#1e7a38] text-white'
                      : 'bg-black/60 text-white/80 hover:bg-black/80'
                  }`}
                >
                  <Sliders size={11} />
                  <span>{img.connectedToCarousel ? 'Carousel Active' : 'Link Carousel'}</span>
                </button>

                {perm.canDelete && (
                  <button
                    type="button"
                    onClick={() =>
                      setDeletingTarget({ kind: 'image', id: img.id, name: img.name })
                    }
                    className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded bg-black/60 text-white/90 shadow hover:bg-[#d92d52] transition-all"
                    title="Delete image"
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
                <div>
                  <h4 className="truncate font-serif text-sm font-bold text-[#141c16]" title={img.name}>
                    {img.name}
                  </h4>

                  <div className="mt-2 flex items-center justify-between rounded border border-[#e1e8de] bg-[#f7f9f5] px-2.5 py-1.5 text-[11px] text-[#434d45]">
                    <span className="flex max-w-[220px] items-center gap-1 truncate font-mono">
                      <Folder size={12} className="shrink-0 text-[#1e7a38]" />
                      <span className="truncate">
                        {img.url.startsWith('data:') ? `${img.directory}${img.name}` : img.url}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(img.url, img.id)}
                      className="ml-1 shrink-0 text-[#1e7a38] hover:text-[#145627]"
                      title="Copy image URL"
                    >
                      {copiedId === img.id ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1 border-t border-[#eef2ec] pt-2 text-[11px] text-[#68736a]">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1">
                      <User size={11} />
                      <span>{img.uploadedBy}</span>
                    </span>
                    <span className="font-mono">
                      {img.size} ({img.dimensions})
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px]">
                    <Clock size={10} />
                    <span>Uploaded {img.uploadedAt}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: DOCUMENTS */}
      {activeTab === 'documents' && (
        <div className="overflow-x-auto rounded border border-[#dce4da] bg-white shadow-xs">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#e1e8de] bg-[#f7f9f5] text-[#434d45]">
              <tr>
                <th className="px-4 py-3 font-semibold uppercase">No</th>
                <th className="px-4 py-3 font-semibold uppercase">Document Name</th>
                <th className="px-4 py-3 font-semibold uppercase">Reference Path / Link</th>
                <th className="px-4 py-3 font-semibold uppercase">Type</th>
                <th className="px-4 py-3 font-semibold uppercase">Uploaded By</th>
                <th className="px-4 py-3 text-right font-semibold uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef2ec] text-[#141c16]">
              {filteredDocs.map((doc, idx) => (
                <tr key={doc.id} className="hover:bg-[#fafcf9]">
                  <td className="px-4 py-3.5 font-mono text-[#68736a]">{idx + 1}</td>
                  <td className="flex items-center gap-2 px-4 py-3.5 font-bold">
                    <FileText size={15} className="shrink-0 text-[#1e7a38]" />
                    <span>{doc.name}</span>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-[11px] text-[#434d45]">
                    <div className="flex items-center gap-1.5">
                      <span>{doc.url}</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(doc.url, doc.id)}
                        className="text-[#1e7a38] hover:text-[#145627]"
                        title="Copy URL"
                      >
                        {copiedId === doc.id ? <Check size={12} /> : <Copy size={12} />}
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="rounded bg-[#edf3ea] px-2 py-0.5 text-[10px] font-semibold text-[#145627]">
                      {doc.size} · {doc.fileType}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-[#68736a]">{doc.uploadedBy}</td>
                  <td className="space-x-1 whitespace-nowrap px-4 py-3.5 text-right">
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block rounded p-1.5 text-[#434d45] hover:bg-[#e8f4eb] hover:text-[#145627]"
                      title="Open document page"
                    >
                      <ExternalLink size={14} />
                    </a>
                    {perm.canDelete && (
                      <button
                        type="button"
                        onClick={() =>
                          setDeletingTarget({ kind: 'doc', id: doc.id, name: doc.name })
                        }
                        className="rounded p-1.5 text-[#d92d52] hover:bg-[#fdf1f3]"
                        title="Delete document"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Upload Image Modal with Drag-and-Drop */}
      <ModalDialog
        isOpen={uploadImageModal}
        onClose={() => setUploadImageModal(false)}
        title="Upload Image Asset"
        subtitle="Drag & drop file gambar dari komputer atau masukkan path/URL."
      >
        <form onSubmit={handleSaveImage} className="space-y-4">
          <div
            onDragOver={(e) => {
              e.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragging(false)
              handleLocalFilePick(e.dataTransfer.files?.[0])
            }}
            onClick={() => fileInputRef.current?.click()}
            className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded border-2 border-dashed p-6 text-center transition-colors ${
              dragging
                ? 'border-[#1e7a38] bg-[#e8f4eb]'
                : 'border-[#cdd8c9] bg-[#f7f9f5] hover:border-[#1e7a38]'
            }`}
          >
            {imageForm.url ? (
              <img
                src={imageForm.url}
                alt="Preview"
                className="max-h-36 rounded border border-[#dce4da] object-contain"
              />
            ) : (
              <Upload size={22} className="text-[#1e7a38]" />
            )}
            <p className="text-xs font-semibold text-[#141c16]">
              {uploadingFile
                ? 'Compressing & preparing image...'
                : 'Click or drag & drop an image file here'}
            </p>
            <p className="text-[11px] text-[#68736a]">
              PNG, JPG, WebP — otomatis dioptimalkan untuk browser storage
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleLocalFilePick(e.target.files?.[0])}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Image File Name <span className="text-[#d92d52]">*</span>
            </label>
            <input
              type="text"
              required
              value={imageForm.name}
              onChange={(e) => setImageForm({ ...imageForm, name: e.target.value })}
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
              placeholder="e.g. fox-hotel-event-2026.jpg"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Image Path / URL <span className="text-[#d92d52]">*</span>
            </label>
            <input
              type="text"
              required
              value={imageForm.url}
              onChange={(e) => setImageForm({ ...imageForm, url: e.target.value })}
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
              placeholder="/images/... atau https://... (otomatis terisi saat upload)"
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="carouselCheck"
              checked={imageForm.connectToCarousel}
              onChange={(e) =>
                setImageForm({ ...imageForm, connectToCarousel: e.target.checked })
              }
              className="accent-[#1e7a38]"
            />
            <label htmlFor="carouselCheck" className="cursor-pointer text-xs font-medium text-[#141c16]">
              Mark image as carousel-featured asset
            </label>
          </div>

          <div className="flex justify-end gap-2 border-t border-[#e5ebe3] pt-4">
            <button
              type="button"
              onClick={() => setUploadImageModal(false)}
              className="rounded border border-[#cdd8c9] px-4 py-2 text-xs font-semibold text-[#434d45] hover:bg-[#f1f5ef]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-[#1e7a38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#145627]"
            >
              Save to Library
            </button>
          </div>
        </form>
      </ModalDialog>

      {/* Upload Document Modal */}
      <ModalDialog
        isOpen={uploadDocModal}
        onClose={() => setUploadDocModal(false)}
        title="Add Corporate Document"
        subtitle="Tambahkan dokumen kebijakan, laporan tata kelola, atau fact sheet."
      >
        <form onSubmit={handleSaveDoc} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Document Name <span className="text-[#d92d52]">*</span>
            </label>
            <input
              type="text"
              required
              value={docForm.name}
              onChange={(e) => setDocForm({ ...docForm, name: e.target.value })}
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Document URL / Route <span className="text-[#d92d52]">*</span>
            </label>
            <input
              type="text"
              required
              value={docForm.url}
              onChange={(e) => setDocForm({ ...docForm, url: e.target.value })}
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
              placeholder="/about#code-of-ethics atau https://..."
            />
          </div>

          <div className="flex justify-end gap-2 border-t border-[#e5ebe3] pt-4">
            <button
              type="button"
              onClick={() => setUploadDocModal(false)}
              className="rounded border border-[#cdd8c9] px-4 py-2 text-xs font-semibold text-[#434d45] hover:bg-[#f1f5ef]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-[#1e7a38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#145627]"
            >
              Save Document
            </button>
          </div>
        </form>
      </ModalDialog>

      <ConfirmDialog
        isOpen={Boolean(deletingTarget)}
        title="Delete Media Asset?"
        message={`Delete "${deletingTarget?.name}" from Media Library?`}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeletingTarget(null)}
      />
    </div>
  )
}
