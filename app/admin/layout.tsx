import type { Metadata } from 'next'
import AdminShell from '@/components/admin/admin-shell'

export const metadata: Metadata = {
  title: 'Halla Mohana — CMS Portal',
  description: 'Enterprise Content Management System for PT Halla Mohana',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <AdminShell>{children}</AdminShell>
}
