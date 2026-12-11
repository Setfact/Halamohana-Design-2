'use client'

import { useEffect, useState } from 'react'
import {
  User as UserIcon,
  Shield,
  History,
  UserCheck,
  Plus,
  Edit2,
  Trash2,
  Save,
  ShieldCheck,
} from 'lucide-react'
import {
  useCMSState,
  initialUserProfile,
  initialAdminUsers,
  initialRoles,
  initialActivityLogs,
  appendActivityLog,
  useModulePermission,
} from '@/lib/cms-store'
import type {
  AdminUser,
  AdminRole,
  UserProfile,
  ActivityLog,
  RolePermission,
} from '@/lib/cms-types'
import ModalDialog from '@/components/admin/modal-dialog'
import ConfirmDialog from '@/components/admin/confirm-dialog'
import MediaPickerField from '@/components/admin/media-picker-field'
import { useToast } from '@/components/admin/toast-context'
import { NoViewAccessState, ReadOnlyNotice } from '@/components/admin/permission-banner'

export default function UsersAdministrationPage() {
  const perm = useModulePermission('User Management')
  const { showToast } = useToast()

  const [activeTab, setActiveTab] = useState<'profile' | 'users' | 'roles' | 'history'>('profile')

  const [profile, setProfile, profileHydrated] = useCMSState<UserProfile>(
    'user_profile',
    initialUserProfile
  )
  const [users, setUsers] = useCMSState<AdminUser[]>('admin_users', initialAdminUsers)
  const [roles, setRoles] = useCMSState<AdminRole[]>('admin_roles', initialRoles)
  const [logs, setLogs] = useCMSState<ActivityLog[]>('activity_logs', initialActivityLogs)

  const [profileForm, setProfileForm] = useState<UserProfile>(initialUserProfile)

  const [userModalOpen, setUserModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null)
  const [userFormData, setUserFormData] = useState<Partial<AdminUser>>({
    name: '',
    email: '',
    role: 'Editor & Marketing',
    status: 'active',
  })

  const [roleModalOpen, setRoleModalOpen] = useState(false)
  const [editingRole, setEditingRole] = useState<AdminRole | null>(null)
  const [roleFormData, setRoleFormData] = useState<Partial<AdminRole>>({
    name: '',
    description: '',
  })

  const [confirmTarget, setConfirmTarget] = useState<
    | { kind: 'user'; id: string; label: string }
    | { kind: 'role'; id: string; label: string }
    | { kind: 'clearLogs' }
    | null
  >(null)

  const [historySearch, setHistorySearch] = useState('')
  const [historyStatus, setHistoryStatus] = useState<'all' | 'success' | 'warning' | 'error'>('all')

  // Fix hydration bug: keep profile form synced once localStorage hydrates
  useEffect(() => {
    if (profileHydrated) {
      setProfileForm(profile)
    }
  }, [profileHydrated, profile])

  if (!perm.canView) {
    return <NoViewAccessState moduleName="User Management" />
  }

  const readOnly = !perm.canEdit

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (readOnly) return
    setProfile(profileForm)
    appendActivityLog({
      action: 'Updated Admin Profile',
      module: 'User Management',
      details: `${profileForm.fullName} (${profileForm.email})`,
    })
    showToast('Profile saved and synced to top header!')
  }

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault()
    if (!userFormData.name?.trim() || !userFormData.email?.trim()) return

    if (editingUser) {
      setUsers(
        users.map((u) =>
          u.id === editingUser.id
            ? {
                ...u,
                name: userFormData.name!.trim(),
                email: userFormData.email!.trim(),
                role: userFormData.role || u.role,
                status: (userFormData.status as AdminUser['status']) || u.status,
              }
            : u
        )
      )
      appendActivityLog({
        action: 'Updated Admin User',
        module: 'User Management',
        details: userFormData.name,
      })
      showToast('Admin user updated.')
    } else {
      const newUser: AdminUser = {
        id: `usr-${Date.now()}`,
        name: userFormData.name.trim(),
        email: userFormData.email.trim(),
        role: userFormData.role || 'Editor & Marketing',
        status: (userFormData.status as AdminUser['status']) || 'active',
        lastLogin: 'Never',
        createdAt: new Date().toISOString().slice(0, 10),
      }
      setUsers([...users, newUser])
      appendActivityLog({
        action: 'Created Admin User',
        module: 'User Management',
        details: `${newUser.name} (${newUser.role})`,
      })
      showToast(`Created user "${newUser.name}".`)
    }
    setUserModalOpen(false)
    setEditingUser(null)
  }

  const handleSaveRole = (e: React.FormEvent) => {
    e.preventDefault()
    if (!roleFormData.name?.trim()) return

    if (editingRole) {
      setRoles(
        roles.map((r) =>
          r.id === editingRole.id
            ? { ...r, name: roleFormData.name!.trim(), description: roleFormData.description || '' }
            : r
        )
      )
      appendActivityLog({
        action: 'Updated Role Info',
        module: 'User Management',
        details: roleFormData.name,
      })
      showToast('Role updated.')
    } else {
      const newRole: AdminRole = {
        id: `role-${Date.now()}`,
        name: roleFormData.name.trim(),
        description: roleFormData.description || '',
        userCount: 0,
        permissions: initialRoles[0].permissions.map((p) => ({
          ...p,
          canDelete: false,
        })),
      }
      setRoles([...roles, newRole])
      appendActivityLog({
        action: 'Created Custom Role',
        module: 'User Management',
        details: newRole.name,
      })
      showToast(`Created role "${newRole.name}".`)
    }
    setRoleModalOpen(false)
    setEditingRole(null)
  }

  // Immutable permission toggle (fixes direct mutation bug)
  const toggleRolePermission = (
    roleId: string,
    moduleIdx: number,
    field: keyof Omit<RolePermission, 'module'>,
    checked: boolean
  ) => {
    if (readOnly) return
    setRoles((prevRoles) =>
      prevRoles.map((role) => {
        if (role.id !== roleId) return role
        const nextPermissions = role.permissions.map((p, idx) =>
          idx === moduleIdx ? { ...p, [field]: checked } : p
        )
        return { ...role, permissions: nextPermissions }
      })
    )
    showToast('Role permission matrix updated live.', 'info')
  }

  const executeConfirm = () => {
    if (!confirmTarget) return
    if (confirmTarget.kind === 'user') {
      setUsers(users.filter((u) => u.id !== confirmTarget.id))
      appendActivityLog({
        action: 'Deleted Admin User',
        module: 'User Management',
        status: 'warning',
        details: confirmTarget.label,
      })
      showToast(`Removed user "${confirmTarget.label}".`, 'info')
    } else if (confirmTarget.kind === 'role') {
      setRoles(roles.filter((r) => r.id !== confirmTarget.id))
      appendActivityLog({
        action: 'Deleted Role',
        module: 'User Management',
        status: 'warning',
        details: confirmTarget.label,
      })
      showToast(`Removed role "${confirmTarget.label}".`, 'info')
    } else if (confirmTarget.kind === 'clearLogs') {
      setLogs([])
      showToast('Activity logs cleared.', 'info')
    }
    setConfirmTarget(null)
  }

  return (
    <div className="space-y-6">
      <ReadOnlyNotice perm={perm} />

      <div>
        <h2 className="font-serif text-2xl font-bold text-[#141c16]">
          User, Role &amp; Access Administration
        </h2>
        <p className="mt-1 text-xs text-[#68736a]">
          Kelola profil admin, daftar akun, matriks izin role (langsung berlaku saat mengganti Role Simulasi di header), dan log aktivitas otomatis.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap border-b border-[#dce4da] rounded bg-white px-4 shadow-xs">
        {(
          [
            { id: 'profile', label: 'My Profile', icon: UserIcon },
            { id: 'users', label: `Users (${users.length})`, icon: UserCheck },
            { id: 'roles', label: `Roles & Permissions (${roles.length})`, icon: Shield },
            { id: 'history', label: `Activity Logs (${logs.length})`, icon: History },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon
          const active = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 border-b-2 px-4 py-3 text-xs font-semibold tracking-wide transition-all ${
                active
                  ? 'border-[#1e7a38] text-[#145627]'
                  : 'border-transparent text-[#68736a] hover:text-[#141c16]'
              }`}
            >
              <Icon size={15} />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* TAB 1: PROFILE */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          <div className="flex flex-col items-center rounded border border-[#dce4da] bg-white p-6 text-center shadow-xs">
            <div className="relative">
              <img
                src={profile.avatar}
                alt={profile.fullName}
                className="h-24 w-24 rounded-full border-2 border-[#1e7a38] object-cover shadow"
              />
              <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-white bg-[#1e7a38]" />
            </div>
            <h3 className="mt-4 font-serif text-lg font-bold text-[#141c16]">
              {profile.fullName}
            </h3>
            <p className="mt-1 rounded-full bg-[#e8f4eb] px-3 py-0.5 text-xs font-semibold text-[#145627]">
              {profile.role}
            </p>
            <p className="mt-2 text-xs text-[#434d45]">{profile.email}</p>
            <p className="font-mono text-xs text-[#68736a]">{profile.phone}</p>

            <div className="mt-5 w-full border-t border-[#eef2ec] pt-4 text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1e7a38]">
                Bio / Responsibilities
              </span>
              <p className="mt-1 text-xs leading-relaxed text-[#434d45]">{profile.bio}</p>
            </div>
          </div>

          <div className="rounded border border-[#dce4da] bg-white p-6 shadow-xs lg:col-span-2">
            <h3 className="mb-5 border-b border-[#e5ebe3] pb-3 font-serif text-base font-bold text-[#141c16]">
              Edit Profile Information
            </h3>

            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    disabled={readOnly}
                    value={profileForm.fullName}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, fullName: e.target.value })
                    }
                    className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none disabled:opacity-60"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    disabled={readOnly}
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none disabled:opacity-60"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>

              <MediaPickerField
                label="Profile Avatar"
                value={profileForm.avatar}
                onChange={(url) => setProfileForm({ ...profileForm, avatar: url })}
                disabled={readOnly}
              />

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                  Bio / Responsibilities
                </label>
                <textarea
                  rows={3}
                  disabled={readOnly}
                  value={profileForm.bio}
                  onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                  className="w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] p-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none disabled:opacity-60"
                />
              </div>

              {!readOnly && (
                <div className="flex justify-end border-t border-[#e5ebe3] pt-4">
                  <button
                    type="submit"
                    className="flex h-9 items-center gap-1.5 rounded bg-[#1e7a38] px-5 text-xs font-semibold text-white hover:bg-[#145627] transition-colors"
                  >
                    <Save size={14} />
                    <span>Update Profile</span>
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: USERS */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded border border-[#dce4da] bg-white p-4">
            <div>
              <h3 className="font-serif text-base font-bold text-[#141c16]">
                Administrator Users
              </h3>
              <p className="text-xs text-[#68736a]">
                Kelola daftar anggota tim yang memiliki akses ke CMS PT Halla Mohana.
              </p>
            </div>
            {perm.canCreate && (
              <button
                type="button"
                onClick={() => {
                  setEditingUser(null)
                  setUserFormData({
                    name: '',
                    email: '',
                    role: 'Editor & Marketing',
                    status: 'active',
                  })
                  setUserModalOpen(true)
                }}
                className="flex h-9 items-center gap-1.5 rounded bg-[#1e7a38] px-4 text-xs font-semibold text-white hover:bg-[#145627]"
              >
                <Plus size={14} />
                <span>Add User</span>
              </button>
            )}
          </div>

          <div className="overflow-x-auto rounded border border-[#dce4da] bg-white shadow-xs">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#e1e8de] bg-[#f7f9f5] text-[#434d45]">
                <tr>
                  <th className="px-4 py-3 font-semibold uppercase">No</th>
                  <th className="px-4 py-3 font-semibold uppercase">Name</th>
                  <th className="px-4 py-3 font-semibold uppercase">Email</th>
                  <th className="px-4 py-3 font-semibold uppercase">Role</th>
                  <th className="px-4 py-3 font-semibold uppercase">Status</th>
                  <th className="px-4 py-3 font-semibold uppercase">Last Login</th>
                  <th className="px-4 py-3 text-right font-semibold uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef2ec] text-[#141c16]">
                {users.map((u, i) => (
                  <tr key={u.id} className="hover:bg-[#fafcf9]">
                    <td className="px-4 py-3 font-mono text-[#68736a]">{i + 1}</td>
                    <td className="px-4 py-3 font-bold">{u.name}</td>
                    <td className="px-4 py-3 text-[#434d45]">{u.email}</td>
                    <td className="px-4 py-3">
                      <span className="rounded bg-[#e8f4eb] px-2.5 py-0.5 text-[11px] font-semibold text-[#145627]">
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          u.status === 'active'
                            ? 'bg-[#e8f4eb] text-[#145627]'
                            : 'bg-[#fdf1f3] text-[#b01e3f]'
                        }`}
                      >
                        {u.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-[#68736a]">
                      {u.lastLogin}
                    </td>
                    <td className="space-x-1 whitespace-nowrap px-4 py-3 text-right">
                      {perm.canEdit && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingUser(u)
                            setUserFormData({
                              name: u.name,
                              email: u.email,
                              role: u.role,
                              status: u.status,
                            })
                            setUserModalOpen(true)
                          }}
                          className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f4eb] hover:text-[#145627]"
                          title="Edit User"
                        >
                          <Edit2 size={14} />
                        </button>
                      )}
                      {perm.canDelete && (
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmTarget({ kind: 'user', id: u.id, label: u.name })
                          }
                          className="rounded p-1.5 text-[#d92d52] hover:bg-[#fdf1f3]"
                          title="Delete User"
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
        </div>
      )}

      {/* TAB 3: ROLES & PERMISSIONS */}
      {activeTab === 'roles' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between rounded border border-[#dce4da] bg-white p-4">
            <div>
              <h3 className="font-serif text-base font-bold text-[#141c16]">
                Roles &amp; Permissions Matrix
              </h3>
              <p className="text-xs text-[#68736a]">
                Setiap centang langsung memengaruhi hak akses Role Simulasi di seluruh halaman CMS.
              </p>
            </div>
            {perm.canCreate && (
              <button
                type="button"
                onClick={() => {
                  setEditingRole(null)
                  setRoleFormData({ name: '', description: '' })
                  setRoleModalOpen(true)
                }}
                className="flex h-9 items-center gap-1.5 rounded bg-[#1e7a38] px-4 text-xs font-semibold text-white hover:bg-[#145627]"
              >
                <Plus size={14} />
                <span>Create Role</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6">
            {roles.map((r) => {
              const liveUserCount = users.filter((u) => u.role === r.name).length
              return (
                <div
                  key={r.id}
                  className="space-y-4 rounded border border-[#dce4da] bg-white p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between border-b border-[#e5ebe3] pb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <ShieldCheck size={18} className="text-[#1e7a38]" />
                        <h4 className="font-serif text-base font-bold text-[#141c16]">{r.name}</h4>
                        <span className="rounded bg-[#edf3ea] px-2 py-0.5 text-[11px] font-semibold text-[#145627]">
                          {liveUserCount} Assigned {liveUserCount === 1 ? 'User' : 'Users'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#68736a]">{r.description}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {perm.canEdit && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingRole(r)
                            setRoleFormData({ name: r.name, description: r.description })
                            setRoleModalOpen(true)
                          }}
                          className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f4eb]"
                          title="Edit Role Info"
                        >
                          <Edit2 size={14} />
                        </button>
                      )}
                      {perm.canDelete && r.name !== 'Super Administrator' && (
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmTarget({ kind: 'role', id: r.id, label: r.name })
                          }
                          className="rounded p-1.5 text-[#d92d52] hover:bg-[#fdf1f3]"
                          title="Delete Role"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-[#e1e8de] bg-[#f7f9f5] text-[#434d45]">
                        <tr>
                          <th className="px-3 py-2 font-semibold">CMS Module</th>
                          <th className="px-3 py-2 text-center font-semibold">View</th>
                          <th className="px-3 py-2 text-center font-semibold">Create</th>
                          <th className="px-3 py-2 text-center font-semibold">Edit</th>
                          <th className="px-3 py-2 text-center font-semibold">Delete</th>
                          <th className="px-3 py-2 text-center font-semibold">Visibility</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#eef2ec] text-[#141c16]">
                        {r.permissions.map((p, idx) => (
                          <tr key={p.module} className="hover:bg-[#fafcf9]">
                            <td className="px-3 py-2.5 font-medium">{p.module}</td>
                            {(
                              [
                                'canView',
                                'canCreate',
                                'canEdit',
                                'canDelete',
                                'canToggleVisibility',
                              ] as const
                            ).map((field) => (
                              <td key={field} className="px-3 py-2.5 text-center">
                                <input
                                  type="checkbox"
                                  disabled={readOnly}
                                  checked={p[field]}
                                  onChange={(e) =>
                                    toggleRolePermission(r.id, idx, field, e.target.checked)
                                  }
                                  className="accent-[#1e7a38]"
                                />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* TAB 4: ACTIVITY LOGS */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 rounded border border-[#dce4da] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-serif text-base font-bold text-[#141c16]">
                Live Activity &amp; Audit Trail
              </h3>
              <p className="text-xs text-[#68736a]">
                Mencatat secara otomatis setiap aksi simpan, publikasi, dan hapus di seluruh modul CMS.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={historyStatus}
                onChange={(e) =>
                  setHistoryStatus(e.target.value as 'all' | 'success' | 'warning' | 'error')
                }
                className="h-9 rounded border border-[#cdd8c9] bg-[#f7f9f5] px-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
              >
                <option value="all">All Status</option>
                <option value="success">Success</option>
                <option value="warning">Warning</option>
                <option value="error">Error</option>
              </select>
              <input
                type="text"
                placeholder="Filter by user, action, or module..."
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                className="h-9 w-56 rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
              />
              {perm.canDelete && logs.length > 0 && (
                <button
                  type="button"
                  onClick={() => setConfirmTarget({ kind: 'clearLogs' })}
                  className="h-9 rounded border border-[#f4c7d0] bg-[#fdf1f3] px-3 text-xs font-semibold text-[#b01e3f] hover:bg-[#d92d52] hover:text-white transition-colors"
                >
                  Clear Logs
                </button>
              )}
            </div>
          </div>

          <div className="overflow-x-auto rounded border border-[#dce4da] bg-white shadow-xs">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#e1e8de] bg-[#f7f9f5] text-[#434d45]">
                <tr>
                  <th className="px-4 py-3 font-semibold uppercase">No</th>
                  <th className="px-4 py-3 font-semibold uppercase">Timestamp</th>
                  <th className="px-4 py-3 font-semibold uppercase">User</th>
                  <th className="px-4 py-3 font-semibold uppercase">Action</th>
                  <th className="px-4 py-3 font-semibold uppercase">Module</th>
                  <th className="px-4 py-3 font-semibold uppercase">Details</th>
                  <th className="px-4 py-3 text-center font-semibold uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef2ec] text-[#141c16]">
                {logs
                  .filter((l) => {
                    if (historyStatus !== 'all' && l.status !== historyStatus) return false
                    const q = historySearch.toLowerCase()
                    return (
                      l.userName.toLowerCase().includes(q) ||
                      l.action.toLowerCase().includes(q) ||
                      l.module.toLowerCase().includes(q) ||
                      (l.details || '').toLowerCase().includes(q)
                    )
                  })
                  .map((log, i) => (
                    <tr key={log.id} className="hover:bg-[#fafcf9]">
                      <td className="px-4 py-3 font-mono text-[#68736a]">{i + 1}</td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-[11px] text-[#68736a]">
                        {log.timestamp}
                      </td>
                      <td className="px-4 py-3 font-semibold">{log.userName}</td>
                      <td className="px-4 py-3 font-medium">{log.action}</td>
                      <td className="px-4 py-3">
                        <span className="rounded bg-[#edf3ea] px-2 py-0.5 text-[11px] font-semibold text-[#145627]">
                          {log.module}
                        </span>
                      </td>
                      <td className="max-w-xs truncate px-4 py-3 text-[#68736a]">
                        {log.details}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            log.status === 'success'
                              ? 'bg-[#e8f4eb] text-[#145627]'
                              : log.status === 'warning'
                              ? 'bg-amber-50 text-amber-800'
                              : 'bg-[#fdf1f3] text-[#b01e3f]'
                          }`}
                        >
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* User CRUD Modal */}
      <ModalDialog
        isOpen={userModalOpen}
        onClose={() => setUserModalOpen(false)}
        title={editingUser ? 'Edit Administrator User' : 'Create New Administrator User'}
        subtitle="Atur nama, email, role akses, dan status akun."
      >
        <form onSubmit={handleSaveUser} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Full Name <span className="text-[#d92d52]">*</span>
            </label>
            <input
              type="text"
              required
              value={userFormData.name}
              onChange={(e) => setUserFormData({ ...userFormData, name: e.target.value })}
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Email Address <span className="text-[#d92d52]">*</span>
            </label>
            <input
              type="email"
              required
              value={userFormData.email}
              onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Role Tier
              </label>
              <select
                value={userFormData.role}
                onChange={(e) => setUserFormData({ ...userFormData, role: e.target.value })}
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
              >
                {roles.map((r) => (
                  <option key={r.id} value={r.name}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
                Account Status
              </label>
              <select
                value={userFormData.status}
                onChange={(e) =>
                  setUserFormData({
                    ...userFormData,
                    status: e.target.value as 'active' | 'inactive',
                  })
                }
                className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-[#e5ebe3] pt-4">
            <button
              type="button"
              onClick={() => setUserModalOpen(false)}
              className="rounded border border-[#cdd8c9] px-4 py-2 text-xs font-semibold text-[#434d45] hover:bg-[#f1f5ef]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-[#1e7a38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#145627]"
            >
              Save User
            </button>
          </div>
        </form>
      </ModalDialog>

      {/* Role CRUD Modal */}
      <ModalDialog
        isOpen={roleModalOpen}
        onClose={() => setRoleModalOpen(false)}
        title={editingRole ? 'Edit Role Info' : 'Create Custom Role'}
        subtitle="Definisikan nama role baru dan deskripsi perannya."
      >
        <form onSubmit={handleSaveRole} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Role Name <span className="text-[#d92d52]">*</span>
            </label>
            <input
              type="text"
              required
              value={roleFormData.name}
              onChange={(e) => setRoleFormData({ ...roleFormData, name: e.target.value })}
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] px-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
              placeholder="e.g. Media Publisher"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#26332a]">
              Description
            </label>
            <textarea
              rows={3}
              value={roleFormData.description}
              onChange={(e) => setRoleFormData({ ...roleFormData, description: e.target.value })}
              className="w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] p-3 text-xs text-[#141c16] focus:border-[#1e7a38] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 border-t border-[#e5ebe3] pt-4">
            <button
              type="button"
              onClick={() => setRoleModalOpen(false)}
              className="rounded border border-[#cdd8c9] px-4 py-2 text-xs font-semibold text-[#434d45] hover:bg-[#f1f5ef]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-[#1e7a38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#145627]"
            >
              Save Role
            </button>
          </div>
        </form>
      </ModalDialog>

      <ConfirmDialog
        isOpen={Boolean(confirmTarget)}
        title={
          confirmTarget?.kind === 'clearLogs'
            ? 'Clear Activity Logs?'
            : confirmTarget?.kind === 'role'
            ? 'Delete Custom Role?'
            : 'Delete Admin User?'
        }
        message={
          confirmTarget?.kind === 'clearLogs'
            ? 'Remove all recorded activity history entries from local CMS storage?'
            : `Delete "${confirmTarget && 'label' in confirmTarget ? confirmTarget.label : ''}" permanently?`
        }
        confirmLabel="Confirm"
        onConfirm={executeConfirm}
        onCancel={() => setConfirmTarget(null)}
      />
    </div>
  )
}
