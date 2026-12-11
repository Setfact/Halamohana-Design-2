'use client'

import { useMemo, useRef, useState } from 'react'
import { Check, Image as ImageIcon, Search, Upload, X } from 'lucide-react'
import {
  BUILTIN_PUBLIC_IMAGES,
  initialMediaImages,
  initialUserProfile,
  useCMSState,
  formatLocalTimestamp,
} from '@/lib/cms-store'
import type { MediaImage, UserProfile } from '@/lib/cms-types'
import ModalDialog from './modal-dialog'

export async function compressImageToDataUrl(
  file: File,
  maxWidth = 1400,
  quality = 0.82
): Promise<{ dataUrl: string; width: number; height: number; sizeLabel: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Failed to read image file.'))
    reader.onload = () => {
      const img = new window.Image()
      img.onerror = () => reject(new Error('Invalid image file.'))
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1
        const targetW = Math.round(img.width * scale)
        const targetH = Math.round(img.height * scale)

        const canvas = document.createElement('canvas')
        canvas.width = targetW
        canvas.height = targetH
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve({
            dataUrl: String(reader.result),
            width: img.width,
            height: img.height,
            sizeLabel: `${Math.max(1, Math.round(file.size / 1024))} KB`,
          })
          return
        }

        ctx.drawImage(img, 0, 0, targetW, targetH)
        const isPngTransparent = file.type === 'image/png' && file.size < 320_000
        const mime = isPngTransparent ? 'image/png' : 'image/jpeg'
        const dataUrl = canvas.toDataURL(mime, quality)
        const approxKb = Math.max(1, Math.round((dataUrl.length * 0.75) / 1024))
        const sizeLabel =
          approxKb >= 1024 ? `${(approxKb / 1024).toFixed(1)} MB` : `${approxKb} KB`

        resolve({ dataUrl, width: targetW, height: targetH, sizeLabel })
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

interface MediaPickerFieldProps {
  label: string
  value: string
  onChange: (nextUrl: string) => void
  placeholder?: string
  helperText?: string
  previewBg?: 'light' | 'dark'
  required?: boolean
  disabled?: boolean
}

export default function MediaPickerField({
  label,
  value,
  onChange,
  placeholder = '/images/... atau https://...',
  helperText,
  previewBg = 'light',
  required = false,
  disabled = false,
}: MediaPickerFieldProps) {
  const [mediaImages, setMediaImages] = useCMSState<MediaImage[]>(
    'media_images',
    initialMediaImages
  )
  const [profile] = useCMSState<UserProfile>('user_profile', initialUserProfile)

  const [pickerOpen, setPickerOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const combinedOptions = useMemo(() => {
    const map = new Map<string, { id: string; name: string; url: string; group: string }>()
    for (const img of mediaImages) {
      map.set(img.url, {
        id: img.id,
        name: img.name,
        url: img.url,
        group: 'Media Library',
      })
    }
    for (const item of BUILTIN_PUBLIC_IMAGES) {
      if (!map.has(item.url)) {
        map.set(item.url, {
          id: `builtin-${item.url}`,
          name: item.name,
          url: item.url,
          group: item.group,
        })
      }
    }
    const list = Array.from(map.values())
    if (!search.trim()) return list
    const q = search.toLowerCase()
    return list.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.url.toLowerCase().includes(q)
    )
  }, [mediaImages, search])

  const handleFileUpload = async (file: File | null | undefined) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, JPG, WebP).')
      return
    }
    setUploadError('')
    setUploading(true)
    try {
      const { dataUrl, width, height, sizeLabel } = await compressImageToDataUrl(file)
      const newMedia: MediaImage = {
        id: `img-${Date.now()}`,
        name: file.name,
        directory: '/uploads/cms/',
        url: dataUrl,
        size: sizeLabel,
        dimensions: `${width}x${height}`,
        uploadedBy: profile.fullName,
        uploadedAt: formatLocalTimestamp(),
        connectedToCarousel: false,
      }
      setMediaImages((prev) => [newMedia, ...prev])
      onChange(dataUrl)
      setPickerOpen(false)
    } catch {
      setUploadError('Could not process this image file.')
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold uppercase tracking-wider text-[#26332a]">
        {label}
        {required && <span className="ml-1 text-[#d92d52]">*</span>}
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Live Thumbnail Preview */}
        <div
          className={`flex h-16 w-28 shrink-0 items-center justify-center overflow-hidden rounded border border-[#d6e0d4] p-1.5 ${
            previewBg === 'dark' ? 'bg-[#132217]' : 'bg-[#f7f9f5]'
          }`}
        >
          {value ? (
            <img
              src={value}
              alt={label}
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <ImageIcon size={20} className="text-[#8e9b90]" />
          )}
        </div>

        {/* Input & Quick Actions */}
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <input
              type="text"
              required={required}
              disabled={disabled}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none disabled:opacity-60"
            />
            {value && !disabled && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#cdd8c9] bg-white text-[#68736a] hover:border-[#d92d52] hover:text-[#d92d52]"
                title="Clear image"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {!disabled && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className="inline-flex h-7 items-center gap-1.5 rounded border border-[#cdd8c9] bg-white px-2.5 text-[11px] font-semibold text-[#145627] hover:border-[#1e7a38] hover:bg-[#e8f4eb] transition-colors"
              >
                <ImageIcon size={12} />
                <span>Pilih dari Media</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="inline-flex h-7 items-center gap-1.5 rounded border border-[#1e7a38]/30 bg-[#e8f4eb] px-2.5 text-[11px] font-semibold text-[#145627] hover:bg-[#1e7a38] hover:text-white transition-colors disabled:opacity-50"
              >
                <Upload size={12} />
                <span>{uploading ? 'Mengunggah...' : 'Upload File'}</span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileUpload(e.target.files?.[0])}
              />
            </div>
          )}

          {uploadError && <p className="text-[11px] text-[#d92d52]">{uploadError}</p>}
          {helperText && <p className="text-[11px] text-[#68736a]">{helperText}</p>}
        </div>
      </div>

      {/* Visual Media Picker Modal */}
      <ModalDialog
        isOpen={pickerOpen}
        onClose={() => setPickerOpen(false)}
        title="Pilih Gambar dari Media Library"
        subtitle="Klik salah satu gambar di bawah atau unggah file baru dari komputer Anda."
        maxWidth="max-w-4xl"
      >
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1e7a38]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama gambar atau kategori (FOX Hotel, Atrium, Logo, News)..."
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] pl-9 pr-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded bg-[#1e7a38] px-4 text-xs font-semibold text-white hover:bg-[#145627] transition-colors"
            >
              <Upload size={14} />
              <span>{uploading ? 'Memproses...' : 'Upload dari Komputer'}</span>
            </button>
          </div>

          <div className="grid max-h-[55vh] grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4">
            {combinedOptions.map((item) => {
              const isSelected = value === item.url
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onChange(item.url)
                    setPickerOpen(false)
                  }}
                  className={`group flex flex-col overflow-hidden rounded border text-left transition-all ${
                    isSelected
                      ? 'border-[#1e7a38] ring-2 ring-[#1e7a38]/25'
                      : 'border-[#e1e8de] hover:border-[#1e7a38]'
                  }`}
                >
                  <div className="relative aspect-video w-full bg-[#f3f6f2] overflow-hidden">
                    <img
                      src={item.url}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {isSelected && (
                      <span className="absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#1e7a38] text-white shadow">
                        <Check size={12} />
                      </span>
                    )}
                    <span className="absolute bottom-1.5 left-1.5 rounded bg-[#132217]/75 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white">
                      {item.group}
                    </span>
                  </div>
                  <div className="p-2 bg-white">
                    <p className="truncate text-[11px] font-semibold text-[#141c16]">{item.name}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </ModalDialog>
    </div>
  )
}
