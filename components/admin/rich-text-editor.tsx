'use client'

import { useRef, useEffect, useState, useMemo } from 'react'
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Link as LinkIcon,
  Image as ImageIcon,
  Undo,
  Redo,
  RemoveFormatting,
  Eye,
  FileCode,
  X,
} from 'lucide-react'
import { BUILTIN_PUBLIC_IMAGES, initialMediaImages, useCMSState } from '@/lib/cms-store'
import type { MediaImage } from '@/lib/cms-types'

interface RichTextEditorProps {
  value: string
  onChange: (val: string) => void
  placeholder?: string
  minHeight?: string
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder = 'Write content here...',
  minHeight = '320px',
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const [mediaImages] = useCMSState<MediaImage[]>('media_images', initialMediaImages)

  const [isCodeView, setIsCodeView] = useState(false)
  const [codeValue, setCodeValue] = useState(value)
  const [activePopover, setActivePopover] = useState<'link' | 'image' | null>(null)
  const [linkUrl, setLinkUrl] = useState('')
  const [linkText, setLinkText] = useState('')
  const [imageUrl, setImageUrl] = useState('')

  useEffect(() => {
    if (editorRef.current && !isCodeView) {
      if (editorRef.current.innerHTML !== value) {
        editorRef.current.innerHTML = value || ''
      }
    }
    setCodeValue(value)
  }, [value, isCodeView])

  const wordStats = useMemo(() => {
    const plain = (value || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
    const words = plain ? plain.split(' ').length : 0
    return { words, chars: plain.length }
  }, [value])

  const quickImages = useMemo(() => {
    const seen = new Set<string>()
    const list: { name: string; url: string }[] = []
    for (const img of mediaImages) {
      if (!seen.has(img.url)) {
        seen.add(img.url)
        list.push({ name: img.name, url: img.url })
      }
    }
    for (const b of BUILTIN_PUBLIC_IMAGES) {
      if (!seen.has(b.url)) {
        seen.add(b.url)
        list.push({ name: b.name, url: b.url })
      }
    }
    return list.slice(0, 12)
  }, [mediaImages])

  const handleInput = () => {
    if (editorRef.current) {
      const html = editorRef.current.innerHTML
      onChange(html)
      setCodeValue(html)
    }
  }

  const exec = (command: string, arg: string | undefined = undefined) => {
    if (isCodeView) return
    editorRef.current?.focus()
    document.execCommand(command, false, arg)
    handleInput()
  }

  const insertLink = () => {
    const trimmed = linkUrl.trim()
    if (!trimmed) return
    if (isCodeView) {
      const html = `<a href="${trimmed}" target="_blank" rel="noopener noreferrer">${linkText.trim() || trimmed}</a>`
      const next = codeValue + html
      setCodeValue(next)
      onChange(next)
    } else if (linkText.trim()) {
      exec(
        'insertHTML',
        `<a href="${trimmed}" target="_blank" rel="noopener noreferrer">${linkText.trim()}</a>`
      )
    } else {
      exec('createLink', trimmed)
    }
    setLinkUrl('')
    setLinkText('')
    setActivePopover(null)
  }

  const insertImage = (src: string) => {
    const trimmed = src.trim()
    if (!trimmed) return
    if (isCodeView) {
      const next = `${codeValue}<p><img src="${trimmed}" alt="" /></p>`
      setCodeValue(next)
      onChange(next)
    } else {
      exec('insertHTML', `<p><img src="${trimmed}" alt="" style="max-width:100%;border-radius:4px;" /></p>`)
    }
    setImageUrl('')
    setActivePopover(null)
  }

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCodeValue(e.target.value)
    onChange(e.target.value)
  }

  return (
    <div className="overflow-hidden rounded border border-[#cdd8c9] bg-white shadow-xs">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 border-b border-[#e1e8de] bg-[#f7f9f5] p-2">
        <div className="mr-1 flex items-center border-r border-[#dce4da] pr-1">
          <button
            type="button"
            onClick={() => exec('undo')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Undo (Ctrl+Z)"
          >
            <Undo size={14} />
          </button>
          <button
            type="button"
            onClick={() => exec('redo')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Redo (Ctrl+Y)"
          >
            <Redo size={14} />
          </button>
        </div>

        <div className="mr-1 flex items-center border-r border-[#dce4da] pr-1">
          <button
            type="button"
            onClick={() => exec('formatBlock', '<h1>')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Heading 1"
          >
            <Heading1 size={15} />
          </button>
          <button
            type="button"
            onClick={() => exec('formatBlock', '<h2>')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Heading 2"
          >
            <Heading2 size={15} />
          </button>
          <button
            type="button"
            onClick={() => exec('formatBlock', '<h3>')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Heading 3"
          >
            <Heading3 size={15} />
          </button>
          <button
            type="button"
            onClick={() => exec('formatBlock', '<p>')}
            className="rounded px-2 py-1 text-xs font-semibold text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Normal Paragraph"
          >
            P
          </button>
        </div>

        <div className="mr-1 flex items-center border-r border-[#dce4da] pr-1">
          <button
            type="button"
            onClick={() => exec('bold')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Bold (Ctrl+B)"
          >
            <Bold size={14} />
          </button>
          <button
            type="button"
            onClick={() => exec('italic')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Italic (Ctrl+I)"
          >
            <Italic size={14} />
          </button>
          <button
            type="button"
            onClick={() => exec('underline')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Underline (Ctrl+U)"
          >
            <Underline size={14} />
          </button>
          <button
            type="button"
            onClick={() => exec('strikeThrough')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Strikethrough"
          >
            <Strikethrough size={14} />
          </button>
        </div>

        <div className="mr-1 flex items-center border-r border-[#dce4da] pr-1">
          <button
            type="button"
            onClick={() => exec('justifyLeft')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Align Left"
          >
            <AlignLeft size={14} />
          </button>
          <button
            type="button"
            onClick={() => exec('justifyCenter')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Align Center"
          >
            <AlignCenter size={14} />
          </button>
          <button
            type="button"
            onClick={() => exec('justifyRight')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Align Right"
          >
            <AlignRight size={14} />
          </button>
          <button
            type="button"
            onClick={() => exec('justifyFull')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Justify"
          >
            <AlignJustify size={14} />
          </button>
        </div>

        <div className="mr-1 flex items-center border-r border-[#dce4da] pr-1">
          <button
            type="button"
            onClick={() => exec('insertUnorderedList')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Bullet List"
          >
            <List size={14} />
          </button>
          <button
            type="button"
            onClick={() => exec('insertOrderedList')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Numbered List"
          >
            <ListOrdered size={14} />
          </button>
          <button
            type="button"
            onClick={() => exec('formatBlock', '<blockquote>')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Quote Block"
          >
            <Quote size={14} />
          </button>
        </div>

        <div className="mr-1 flex items-center border-r border-[#dce4da] pr-1">
          <button
            type="button"
            onClick={() => setActivePopover((p) => (p === 'link' ? null : 'link'))}
            className={`rounded p-1.5 transition-colors ${
              activePopover === 'link'
                ? 'bg-[#1e7a38] text-white'
                : 'text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627]'
            }`}
            title="Insert Link"
          >
            <LinkIcon size={14} />
          </button>
          <button
            type="button"
            onClick={() => setActivePopover((p) => (p === 'image' ? null : 'image'))}
            className={`rounded p-1.5 transition-colors ${
              activePopover === 'image'
                ? 'bg-[#1e7a38] text-white'
                : 'text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627]'
            }`}
            title="Insert Image from Media Library"
          >
            <ImageIcon size={14} />
          </button>
          <button
            type="button"
            onClick={() => exec('removeFormat')}
            className="rounded p-1.5 text-[#434d45] hover:bg-[#e8f0e6] hover:text-[#145627] transition-colors"
            title="Clear Formatting"
          >
            <RemoveFormatting size={14} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsCodeView(!isCodeView)}
          className={`ml-auto flex items-center gap-1 rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
            isCodeView
              ? 'bg-[#1e7a38] text-white'
              : 'border border-[#cdd8c9] bg-white text-[#434d45] hover:bg-[#e8f0e6]'
          }`}
          title="Toggle HTML Code View"
        >
          {isCodeView ? <Eye size={13} /> : <FileCode size={13} />}
          <span>{isCodeView ? 'Visual View' : 'HTML Code'}</span>
        </button>
      </div>

      {/* Inline Insert Link Panel */}
      {activePopover === 'link' && (
        <div className="flex flex-wrap items-center gap-2 border-b border-[#e1e8de] bg-[#fafcf9] px-3 py-2.5">
          <input
            type="text"
            value={linkText}
            onChange={(e) => setLinkText(e.target.value)}
            placeholder="Link text (optional)"
            className="h-8 w-44 rounded border border-[#cdd8c9] bg-white px-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
          />
          <input
            type="text"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://hallamohana.co.id atau /properties"
            className="h-8 flex-1 min-w-52 rounded border border-[#cdd8c9] bg-white px-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
          />
          <button
            type="button"
            onClick={insertLink}
            className="h-8 rounded bg-[#1e7a38] px-3 text-xs font-semibold text-white hover:bg-[#145627]"
          >
            Insert Link
          </button>
          <button
            type="button"
            onClick={() => setActivePopover(null)}
            className="flex h-8 w-8 items-center justify-center rounded border border-[#cdd8c9] bg-white text-[#68736a] hover:text-[#141c16]"
          >
            <X size={13} />
          </button>
        </div>
      )}

      {/* Inline Insert Image Panel */}
      {activePopover === 'image' && (
        <div className="space-y-3 border-b border-[#e1e8de] bg-[#fafcf9] p-3">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="/images/... atau https://..."
              className="h-8 flex-1 rounded border border-[#cdd8c9] bg-white px-2.5 text-xs text-[#141c16] focus:border-[#1e7a38] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => insertImage(imageUrl)}
              className="h-8 rounded bg-[#1e7a38] px-3 text-xs font-semibold text-white hover:bg-[#145627]"
            >
              Insert Image
            </button>
            <button
              type="button"
              onClick={() => setActivePopover(null)}
              className="flex h-8 w-8 items-center justify-center rounded border border-[#cdd8c9] bg-white text-[#68736a] hover:text-[#141c16]"
            >
              <X size={13} />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {quickImages.map((img) => (
              <button
                key={img.url}
                type="button"
                onClick={() => insertImage(img.url)}
                className="group overflow-hidden rounded border border-[#dce4da] bg-white text-left hover:border-[#1e7a38]"
                title={img.name}
              >
                <img
                  src={img.url}
                  alt={img.name}
                  className="aspect-video w-full object-cover group-hover:scale-105 transition-transform"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Content Area */}
      {isCodeView ? (
        <textarea
          value={codeValue}
          onChange={handleCodeChange}
          className="w-full bg-[#fafbf9] p-4 font-mono text-xs text-[#141c16] focus:outline-none"
          style={{ minHeight }}
        />
      ) : (
        <div
          ref={editorRef}
          contentEditable
          onInput={handleInput}
          data-placeholder={placeholder}
          className="prose prose-stone max-w-none p-5 text-sm leading-relaxed text-[#141c16] focus:outline-none empty:before:text-[#8f9b91] empty:before:content-[attr(data-placeholder)]"
          style={{ minHeight }}
        />
      )}

      {/* Word & Character Footer */}
      <div className="flex items-center justify-between border-t border-[#e1e8de] bg-[#f7f9f5] px-4 py-1.5 text-[11px] text-[#68736a]">
        <span>Supports headings, bold/italic, lists, links, and embedded images</span>
        <span className="font-mono">
          {wordStats.words} words · {wordStats.chars} chars
        </span>
      </div>
    </div>
  )
}
