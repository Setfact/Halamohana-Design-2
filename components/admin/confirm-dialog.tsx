'use client'

import { useEffect } from 'react'
import { AlertTriangle, X } from 'lucide-react'

interface ConfirmDialogProps {
  isOpen: boolean
  title: string
  message: string
  confirmLabel?: string
  cancelLabel?: string
  danger?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = true,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onCancel])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#132217]/55 backdrop-blur-xs"
        onClick={onCancel}
        aria-hidden="true"
      />
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        className="relative z-10 w-full max-w-md overflow-hidden rounded border border-[#dce4da] bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#e5ebe3] bg-[#f7f9f5] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded ${
                danger ? 'bg-[#fdf1f3] text-[#d92d52]' : 'bg-[#e8f4eb] text-[#1e7a38]'
              }`}
            >
              <AlertTriangle size={16} />
            </div>
            <h3 id="confirm-dialog-title" className="font-serif text-base font-bold text-[#141c16]">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="flex h-7 w-7 items-center justify-center rounded text-[#68736a] hover:bg-[#e8eee6] hover:text-[#141c16]"
            aria-label="Close confirmation"
          >
            <X size={15} />
          </button>
        </div>

        <div className="px-5 py-4">
          <p className="text-xs leading-relaxed text-[#434d45]">{message}</p>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-[#e5ebe3] bg-[#fafbf9] px-5 py-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded border border-[#cdd8c9] bg-white px-4 py-1.5 text-xs font-semibold text-[#434d45] hover:bg-[#f1f5ef] transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`rounded px-4 py-1.5 text-xs font-semibold text-white transition-colors ${
              danger
                ? 'bg-[#d92d52] hover:bg-[#b01e3f]'
                : 'bg-[#1e7a38] hover:bg-[#145627]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
