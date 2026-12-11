'use client'

import Link from 'next/link'
import { Lock, ShieldAlert } from 'lucide-react'
import { useActiveCMSRole } from '@/lib/cms-store'
import type { RolePermission } from '@/lib/cms-types'

export function NoViewAccessState({ moduleName }: { moduleName: string }) {
  const { activeRoleName, setActiveRoleName } = useActiveCMSRole()
  return (
    <div className="mx-auto max-w-lg rounded border border-[#f4c7d0] bg-white p-8 text-center shadow-xs">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#fdf1f3] text-[#d92d52]">
        <Lock size={22} />
      </div>
      <h2 className="font-serif text-xl font-bold text-[#141c16]">Access Restricted</h2>
      <p className="mt-2 text-xs leading-relaxed text-[#434d45]">
        Simulated role <strong className="text-[#141c16]">{activeRoleName}</strong> does not have
        permission to view the <strong>{moduleName}</strong> module. Switch back to Super
        Administrator or adjust permissions in User &amp; Roles.
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setActiveRoleName('Super Administrator')}
          className="rounded bg-[#1e7a38] px-4 py-2 text-xs font-semibold text-white hover:bg-[#145627]"
        >
          Switch to Super Administrator
        </button>
        <Link
          href="/admin"
          className="rounded border border-[#cdd8c9] bg-white px-4 py-2 text-xs font-semibold text-[#434d45] hover:bg-[#f7f9f5]"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}

export function ReadOnlyNotice({ perm }: { perm: RolePermission }) {
  const { activeRoleName } = useActiveCMSRole()
  if (perm.canCreate || perm.canEdit || perm.canDelete) return null
  return (
    <div className="flex items-center gap-2 rounded border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
      <ShieldAlert size={15} className="shrink-0 text-amber-600" />
      <span>
        Viewing in <strong>Read-Only Mode</strong> as <strong>{activeRoleName}</strong>. Switch
        roles in the top header to edit or publish content.
      </span>
    </div>
  )
}
