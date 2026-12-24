import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'motion/react'
import { ExternalLink, Eye, X } from 'lucide-react'
import { useBuilderStore } from '@/store/builderStore'
import { generateFullHTML } from '@/lib/html'
import SegmentedControl from '@/components/ui/SegmentedControl'

const VIEWPORT_OPTIONS = [
  { value: 'desktop', icon: 'Monitor', label: 'Desktop' },
  { value: 'tablet', icon: 'Tablet', label: 'Tablet (768px)' },
  { value: 'mobile', icon: 'Smartphone', label: 'Mobile (390px)' },
]

const WIDTHS = {
  desktop: '100%',
  tablet: '768px',
  mobile: '390px',
}

export default function PreviewModal() {
  const open = useBuilderStore((s) => s.previewOpen)
  const closePreview = useBuilderStore((s) => s.closePreview)
  const nodes = useBuilderStore((s) => s.nodes)
  const rootIds = useBuilderStore((s) => s.rootIds)
  const page = useBuilderStore((s) => s.page)
  const [viewport, setViewport] = useState('desktop')

  const html = useMemo(
    () => (open ? generateFullHTML({ nodes, rootIds, page }) : ''),
    [open, nodes, rootIds, page],
  )

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') closePreview()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, closePreview])

  if (!open) return null

  const handleOpenTab = () => {
    const state = useBuilderStore.getState()
    const blob = new Blob([generateFullHTML(state)], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    window.open(url, '_blank', 'noopener')
    setTimeout(() => URL.revokeObjectURL(url), 60000)
  }

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closePreview()
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 380, damping: 32, mass: 0.8 }}
        className="flex h-[92vh] w-[96vw] max-w-[1500px] flex-col overflow-hidden rounded-2xl bg-slate-900 shadow-2xl ring-1 ring-white/10"
      >
        <div className="flex h-12 shrink-0 items-center gap-2 border-b border-white/10 px-3 sm:px-4">
          <span className="flex shrink-0 items-center gap-2 text-sm font-semibold text-slate-100">
            <Eye className="h-4 w-4 text-indigo-400" />
            <span className="hidden sm:inline">Preview</span>
          </span>
          <div className="mx-auto">
            <SegmentedControl
              options={VIEWPORT_OPTIONS}
              value={viewport}
              onChange={setViewport}
              size="sm"
            />
          </div>
          <button
            type="button"
            title="Open in new tab"
            aria-label="Open preview in new tab"
            onClick={handleOpenTab}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" />
          </button>
          <button
            type="button"
            title="Close preview (Esc)"
            aria-label="Close preview"
            onClick={closePreview}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex flex-1 justify-center overflow-auto bg-slate-200 p-3 sm:p-5">
          <iframe
            title="Page preview"
            srcDoc={html}
            style={{ width: WIDTHS[viewport] || '100%' }}
            className="h-full min-h-[400px] shrink-0 border-0 bg-white shadow-xl transition-[width] duration-300"
          />
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  )
}
