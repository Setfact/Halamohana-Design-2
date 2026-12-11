'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Edit2,
  Trash2,
  Plus,
  ArrowUpDown,
  X,
} from 'lucide-react'

export interface Column<T> {
  key: string
  label: string
  sortable?: boolean
  render?: (item: T, index: number) => React.ReactNode
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  searchPlaceholder?: string
  searchKey?: keyof T | ((item: T) => string)
  onEdit?: (item: T) => void
  onDelete?: (item: T) => void
  onToggleVisibility?: (item: T) => void
  visibilityLabels?: { active: string; hidden: string }
  visibilityColumnLabel?: string
  onAddNew?: () => void
  addNewLabel?: string
  extraActions?: (item: T) => React.ReactNode
  pageSize?: number
  headerAction?: React.ReactNode
}

export default function DataTable<T extends { id?: string | number; visibility?: boolean }>({
  data,
  columns,
  searchPlaceholder = 'Search records...',
  searchKey,
  onEdit,
  onDelete,
  onToggleVisibility,
  visibilityLabels = { active: 'Active', hidden: 'Hidden' },
  visibilityColumnLabel = 'Visibility',
  onAddNew,
  addNewLabel = 'Add New',
  extraActions,
  pageSize = 8,
  headerAction,
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')

  const filteredData = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return data
    return data.filter((item) => {
      if (typeof searchKey === 'function') {
        return searchKey(item).toLowerCase().includes(term)
      }
      if (searchKey) {
        const val = item[searchKey]
        if (val && String(val).toLowerCase().includes(term)) return true
      }
      return Object.values(item as Record<string, unknown>).some((val) => {
        if (val === null || val === undefined) return false
        if (typeof val === 'string' || typeof val === 'number') {
          return String(val).toLowerCase().includes(term)
        }
        return false
      })
    })
  }, [data, searchTerm, searchKey])

  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData
    return [...filteredData].sort((a, b) => {
      const aVal = (a as Record<string, unknown>)[sortKey]
      const bVal = (b as Record<string, unknown>)[sortKey]
      if (aVal === bVal) return 0
      if (aVal === undefined || aVal === null) return 1
      if (bVal === undefined || bVal === null) return -1
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1
      }
      return aVal < bVal ? 1 : -1
    })
  }, [filteredData, sortKey, sortOrder])

  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize))

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  const paginatedData = useMemo(() => {
    const safePage = Math.min(currentPage, totalPages)
    const start = (safePage - 1) * pageSize
    return sortedData.slice(start, start + pageSize)
  }, [sortedData, currentPage, totalPages, pageSize])

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortOrder('asc')
    }
  }

  const hasActions = Boolean(onEdit || onDelete || extraActions)

  return (
    <div className="overflow-hidden rounded border border-[#dce4da] bg-white shadow-xs">
      <div className="flex flex-col gap-3 border-b border-[#e1e8de] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-3">
          <div className="relative w-full max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1e7a38]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value)
                setCurrentPage(1)
              }}
              placeholder={searchPlaceholder}
              className="h-9 w-full rounded border border-[#cdd8c9] bg-[#f7f9f5] pl-9 pr-8 text-xs text-[#141c16] placeholder-[#68736a] focus:border-[#1e7a38] focus:bg-white focus:outline-none transition-all"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('')
                  setCurrentPage(1)
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#68736a] hover:text-[#141c16]"
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            )}
          </div>
          <span className="hidden text-xs text-[#68736a] lg:inline">
            Showing <strong className="text-[#141c16]">{sortedData.length}</strong> entries
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {headerAction}
          {onAddNew && (
            <button
              type="button"
              onClick={onAddNew}
              className="flex h-9 items-center gap-1.5 rounded bg-[#1e7a38] px-3.5 text-xs font-semibold text-white shadow-xs hover:bg-[#145627] transition-all"
            >
              <Plus size={15} />
              <span>{addNewLabel}</span>
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-[#e1e8de] bg-[#f7f9f5] text-[#434d45]">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider"
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => handleSort(col.key)}
                      className="flex items-center gap-1.5 hover:text-[#145627] transition-colors"
                    >
                      <span>{col.label}</span>
                      <ArrowUpDown size={12} className="text-[#68736a]" />
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              ))}

              {onToggleVisibility && (
                <th className="px-4 py-3 text-center text-[11px] font-semibold uppercase tracking-wider">
                  {visibilityColumnLabel}
                </th>
              )}

              {hasActions && (
                <th className="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-wider">
                  Action
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#eef2ec] text-[#141c16]">
            {paginatedData.length > 0 ? (
              paginatedData.map((item, idx) => {
                const globalIndex = (Math.min(currentPage, totalPages) - 1) * pageSize + idx + 1
                const isVisible = item.visibility !== false
                return (
                  <tr
                    key={item.id ? String(item.id) : idx}
                    className="hover:bg-[#fafcf9] transition-colors"
                  >
                    {columns.map((col) => (
                      <td key={col.key} className="px-4 py-3.5 align-middle">
                        {col.render
                          ? col.render(item, globalIndex)
                          : String((item as Record<string, unknown>)[col.key] ?? '-')}
                      </td>
                    ))}

                    {onToggleVisibility && (
                      <td className="px-4 py-3.5 text-center align-middle">
                        <button
                          type="button"
                          onClick={() => onToggleVisibility(item)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all ${
                            isVisible
                              ? 'bg-[#e8f4eb] text-[#145627] hover:bg-[#d7ecd9]'
                              : 'bg-[#fdf1f3] text-[#b01e3f] hover:bg-[#fae2e7]'
                          }`}
                          title={
                            isVisible
                              ? `${visibilityLabels.active} (Click to toggle)`
                              : `${visibilityLabels.hidden} (Click to toggle)`
                          }
                        >
                          {isVisible ? <Eye size={12} /> : <EyeOff size={12} />}
                          <span>{isVisible ? visibilityLabels.active : visibilityLabels.hidden}</span>
                        </button>
                      </td>
                    )}

                    {hasActions && (
                      <td className="space-x-1 whitespace-nowrap px-4 py-3.5 text-right align-middle">
                        {extraActions && extraActions(item)}
                        {onEdit && (
                          <button
                            type="button"
                            onClick={() => onEdit(item)}
                            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f4eb] hover:text-[#145627] transition-colors"
                            title="Edit"
                          >
                            <Edit2 size={14} />
                          </button>
                        )}
                        {onDelete && (
                          <button
                            type="button"
                            onClick={() => onDelete(item)}
                            className="rounded p-1.5 text-[#d92d52] hover:bg-[#fdf1f3] transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                )
              })
            ) : (
              <tr>
                <td
                  colSpan={columns.length + (onToggleVisibility ? 1 : 0) + (hasActions ? 1 : 0)}
                  className="py-12 text-center text-xs text-[#68736a]"
                >
                  No records found matching your query.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-[#e1e8de] bg-[#f7f9f5] px-4 py-3">
          <span className="text-xs text-[#68736a]">
            Page <strong className="text-[#141c16]">{Math.min(currentPage, totalPages)}</strong> of{' '}
            <strong className="text-[#141c16]">{totalPages}</strong>
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="flex h-8 items-center gap-1 rounded border border-[#cdd8c9] bg-white px-2.5 text-xs font-medium text-[#141c16] hover:bg-[#eef3ec] disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
            >
              <ChevronLeft size={14} />
              <span>Prev</span>
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setCurrentPage(num)}
                className={`h-8 w-8 rounded text-xs font-semibold transition-colors ${
                  currentPage === num
                    ? 'bg-[#1e7a38] text-white'
                    : 'border border-[#cdd8c9] bg-white text-[#141c16] hover:bg-[#eef3ec]'
                }`}
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage >= totalPages}
              className="flex h-8 items-center gap-1 rounded border border-[#cdd8c9] bg-white px-2.5 text-xs font-medium text-[#141c16] hover:bg-[#eef3ec] disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
            >
              <span>Next</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
