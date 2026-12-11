'use client'

import { createContext, useCallback, useContext, useState } from 'react'
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'

export type ToastVariant = 'success' | 'info' | 'warning' | 'error'

interface ToastItem {
  id: string
  message: string
  variant: ToastVariant
}

interface ToastContextValue {
  showToast: (message: string, variant?: ToastVariant) => void
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
})

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const showToast = useCallback(
    (message: string, variant: ToastVariant = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
      setToasts((prev) => [...prev.slice(-3), { id, message, variant }])
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, 3600)
    },
    []
  )

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[90] flex w-full max-w-sm flex-col gap-2 pointer-events-none"
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`pointer-events-auto flex items-start gap-2.5 rounded border px-4 py-3 text-xs font-medium shadow-lg transition-all ${
                toast.variant === 'success'
                  ? 'border-[#b9dec3] bg-[#f4fbf6] text-[#145627]'
                  : toast.variant === 'error'
                  ? 'border-[#f4c7d0] bg-[#fdf1f3] text-[#9b1b37]'
                  : toast.variant === 'warning'
                  ? 'border-amber-200 bg-amber-50 text-amber-900'
                  : 'border-[#d6e0d4] bg-white text-[#141c16]'
              }`}
            >
              {toast.variant === 'success' && (
                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#1e7a38]" />
              )}
              {toast.variant === 'error' && (
                <AlertCircle size={15} className="mt-0.5 shrink-0 text-[#d92d52]" />
              )}
              {toast.variant === 'warning' && (
                <AlertCircle size={15} className="mt-0.5 shrink-0 text-amber-600" />
              )}
              {toast.variant === 'info' && (
                <Info size={15} className="mt-0.5 shrink-0 text-[#1e7a38]" />
              )}
              <span className="flex-1 leading-relaxed">{toast.message}</span>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                className="text-current opacity-60 hover:opacity-100"
                aria-label="Dismiss notification"
              >
                <X size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
    </ToastContext.Provider>
  )
}
