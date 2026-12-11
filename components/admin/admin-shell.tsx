'use client'

import { useState } from 'react'
import AdminSidebar from './admin-sidebar'
import AdminHeader from './admin-header'
import { ToastProvider } from './toast-context'

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <ToastProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#f7f9f5] font-sans text-[#141c16]">
        <AdminSidebar
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <AdminHeader onOpenMobileMenu={() => setMobileOpen(true)} />
          <main className="flex-1 overflow-y-auto bg-[#f7f9f5] p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl">{children}</div>
          </main>
        </div>
      </div>
    </ToastProvider>
  )
}
