'use client'

import { useState } from 'react'
import { Mail, MessageCircle, MessageSquare } from 'lucide-react'
import {
  useCMSState,
  initialContactUs,
  appendActivityLog,
  useModulePermission,
} from '@/lib/cms-store'
import type { ContactUsItem } from '@/lib/cms-types'
import DataTable, { Column } from '@/components/admin/data-table'
import ModalDialog from '@/components/admin/modal-dialog'
import ConfirmDialog from '@/components/admin/confirm-dialog'
import { useToast } from '@/components/admin/toast-context'
import { NoViewAccessState, ReadOnlyNotice } from '@/components/admin/permission-banner'

const TOPIC_BADGE: Record<string, { label: string; cls: string }> = {
  corporate: { label: 'Corporate', cls: 'bg-[#e8f4eb] text-[#145627]' },
  leasing: { label: 'PX Leasing', cls: 'bg-[#fdf1f3] text-[#b01e3f]' },
  hospitality: { label: 'FOX MICE/Hotel', cls: 'bg-[#edf3ea] text-[#1e7a38]' },
}

export default function ContactUsInquiriesPage() {
  const perm = useModulePermission('Contact Inquiries')
  const { showToast } = useToast()

  const [messages, setMessages] = useCMSState<ContactUsItem[]>('contact_us', initialContactUs)
  const [filterMode, setFilterMode] = useState<'all' | 'unread' | 'read'>('all')
  const [selectedMessage, setSelectedMessage] = useState<ContactUsItem | null>(null)
  const [deletingMessage, setDeletingMessage] = useState<ContactUsItem | null>(null)

  if (!perm.canView) {
    return <NoViewAccessState moduleName="Contact Inquiries" />
  }

  const filteredMessages = messages.filter((m) => {
    if (filterMode === 'unread') return !m.visibility
    if (filterMode === 'read') return m.visibility
    return true
  })

  const openMessage = (item: ContactUsItem) => {
    setSelectedMessage(item)
    if (!item.visibility && perm.canToggleVisibility) {
      setMessages(messages.map((m) => (m.id === item.id ? { ...m, visibility: true } : m)))
    }
  }

  const columns: Column<ContactUsItem>[] = [
    {
      key: 'no',
      label: 'No',
      sortable: true,
      render: (_, idx) => <span className="font-mono text-[#68736a]">{idx}</span>,
    },
    {
      key: 'fullName',
      label: 'Sender & Subject',
      sortable: true,
      render: (item) => {
        const badge = item.topic ? TOPIC_BADGE[item.topic] : null
        return (
          <div>
            <div className="flex items-center gap-2">
              {!item.visibility && (
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#d92d52]" title="Unread" />
              )}
              <button
                type="button"
                onClick={() => openMessage(item)}
                className="text-left font-bold text-[#141c16] hover:text-[#1e7a38] transition-colors"
              >
                {item.fullName}
              </button>
              {badge && (
                <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${badge.cls}`}>
                  {badge.label}
                </span>
              )}
            </div>
            {item.subject && (
              <p className="mt-0.5 max-w-xs truncate text-[11px] text-[#68736a]">{item.subject}</p>
            )}
          </div>
        )
      },
    },
    {
      key: 'phone',
      label: 'Phone / WA',
      sortable: true,
      render: (item) => (
        <span className="font-mono text-xs text-[#434d45]">{item.phone}</span>
      ),
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
      render: (item) => (
        <a href={`mailto:${item.email}`} className="text-xs text-[#1e7a38] hover:underline">
          {item.email}
        </a>
      ),
    },
    {
      key: 'createTime',
      label: 'Received',
      sortable: true,
      render: (item) => (
        <span className="whitespace-nowrap font-mono text-[11px] text-[#68736a]">
          {item.createTime}
        </span>
      ),
    },
  ]

  const handleToggleRead = (item: ContactUsItem) => {
    if (!perm.canToggleVisibility) return
    const nextRead = !item.visibility
    setMessages(messages.map((m) => (m.id === item.id ? { ...m, visibility: nextRead } : m)))
    showToast(`Marked message from ${item.fullName} as ${nextRead ? 'Read' : 'Unread'}.`, 'info')
  }

  const confirmDelete = () => {
    if (!deletingMessage) return
    setMessages(messages.filter((m) => m.id !== deletingMessage.id))
    if (selectedMessage?.id === deletingMessage.id) setSelectedMessage(null)
    appendActivityLog({
      action: 'Deleted Contact Inquiry',
      module: 'Contact Inquiries',
      status: 'warning',
      details: `Removed inquiry from ${deletingMessage.fullName}.`,
    })
    showToast(`Deleted inquiry from ${deletingMessage.fullName}.`, 'info')
    setDeletingMessage(null)
  }

  const unreadCount = messages.filter((m) => !m.visibility).length

  return (
    <div className="space-y-6">
      <ReadOnlyNotice perm={perm} />

      <div>
        <h2 className="font-serif text-2xl font-bold text-[#141c16]">Contact Us Inquiries</h2>
        <p className="mt-1 text-xs text-[#68736a]">
          Pesan yang dikirim pengunjung dari halaman publik <code>/contact</code> otomatis tercatat di sini dan dapat dibalas via WhatsApp atau Email.
        </p>
      </div>

      <DataTable
        data={filteredMessages}
        columns={columns}
        searchPlaceholder="Search by name, company, email, phone, or subject..."
        visibilityColumnLabel="Status"
        visibilityLabels={{ active: 'Read', hidden: 'Unread' }}
        onToggleVisibility={perm.canToggleVisibility ? handleToggleRead : undefined}
        onDelete={perm.canDelete ? (item) => setDeletingMessage(item) : undefined}
        headerAction={
          <div className="flex items-center gap-1 rounded border border-[#cdd8c9] bg-[#f7f9f5] p-0.5">
            {(
              [
                { id: 'all', label: `All (${messages.length})` },
                { id: 'unread', label: `Unread (${unreadCount})` },
                { id: 'read', label: `Read (${messages.length - unreadCount})` },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilterMode(opt.id)}
                className={`rounded px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  filterMode === opt.id
                    ? opt.id === 'unread'
                      ? 'bg-[#d92d52] text-white'
                      : 'bg-[#1e7a38] text-white'
                    : 'text-[#434d45] hover:text-[#141c16]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        }
        extraActions={(item) => (
          <button
            type="button"
            onClick={() => openMessage(item)}
            className="rounded p-1.5 text-[#1e7a38] hover:bg-[#e8f4eb]"
            title="Read full message"
          >
            <MessageSquare size={14} />
          </button>
        )}
      />

      {/* View Message Modal */}
      <ModalDialog
        isOpen={Boolean(selectedMessage)}
        onClose={() => setSelectedMessage(null)}
        title={selectedMessage?.fullName || 'Contact Inquiry'}
        subtitle={`Submitted on ${selectedMessage?.createTime}${selectedMessage?.company ? ` · ${selectedMessage.company}` : ''}`}
      >
        {selectedMessage && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 rounded border border-[#e1e8de] bg-[#f7f9f5] p-4 text-xs sm:grid-cols-2">
              <div>
                <span className="block text-[#68736a]">Sender Email</span>
                <a
                  href={`mailto:${selectedMessage.email}`}
                  className="font-bold text-[#1e7a38] hover:underline"
                >
                  {selectedMessage.email}
                </a>
              </div>
              <div>
                <span className="block text-[#68736a]">Phone / WhatsApp</span>
                <a href={`tel:${selectedMessage.phone}`} className="font-mono text-[#141c16]">
                  {selectedMessage.phone}
                </a>
              </div>
            </div>

            {selectedMessage.subject && (
              <div>
                <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                  Subject
                </span>
                <p className="text-sm font-semibold text-[#141c16]">{selectedMessage.subject}</p>
              </div>
            )}

            <div>
              <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Inquiry Message
              </span>
              <div className="whitespace-pre-line rounded border border-[#dce4da] bg-white p-4 text-xs leading-relaxed text-[#141c16]">
                {selectedMessage.message}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e5ebe3] pt-4">
              {perm.canToggleVisibility && (
                <button
                  type="button"
                  onClick={() => {
                    handleToggleRead(selectedMessage)
                    setSelectedMessage({
                      ...selectedMessage,
                      visibility: !selectedMessage.visibility,
                    })
                  }}
                  className="text-xs font-semibold text-[#434d45] hover:text-[#1e7a38] hover:underline"
                >
                  Mark as {selectedMessage.visibility ? 'Unread' : 'Read'}
                </button>
              )}

              <div className="flex flex-wrap gap-2">
                <a
                  href={`https://wa.me/${selectedMessage.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                    `Halo ${selectedMessage.fullName}, terima kasih telah menghubungi PT Halla Mohana terkait "${selectedMessage.subject || 'pertanyaan Anda'}".`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded bg-[#1e7a38] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#145627]"
                >
                  <MessageCircle size={13} />
                  <span>Reply via WhatsApp</span>
                </a>
                <a
                  href={`mailto:${selectedMessage.email}?subject=RE: ${encodeURIComponent(
                    selectedMessage.subject || 'Inquiry PT Halla Mohana'
                  )}`}
                  className="flex items-center gap-1.5 rounded border border-[#1e7a38] bg-white px-3.5 py-2 text-xs font-semibold text-[#145627] hover:bg-[#e8f4eb]"
                >
                  <Mail size={13} />
                  <span>Reply via Email</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </ModalDialog>

      <ConfirmDialog
        isOpen={Boolean(deletingMessage)}
        title="Delete Contact Inquiry?"
        message={`Permanently delete inquiry from "${deletingMessage?.fullName}"?`}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeletingMessage(null)}
      />
    </div>
  )
}
