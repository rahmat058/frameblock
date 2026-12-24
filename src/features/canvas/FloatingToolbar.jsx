import { createPortal } from 'react-dom'
import { motion } from 'motion/react'
import { ArrowUp, ArrowDown, ArrowUpToLine, Copy, Trash2 } from 'lucide-react'
import { useBuilderStore } from '@/store/builderStore'
import { useDragStore } from '@/store/dragStore'
import { useElementRect } from '@/hooks/useElementRect'
import { findParent, getSiblings } from '@/lib/node'
import UiIcon from '@/components/ui/UiIcon'

function ToolButton({ icon: Icon, label, onClick, disabled, danger = false }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={
        'flex h-7 w-7 items-center justify-center rounded-md text-slate-300 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-30 ' +
        (danger ? 'hover:bg-rose-500/80 hover:text-white' : '')
      }
    >
      <Icon className="h-3.5 w-3.5" />
    </button>
  )
}

export default function FloatingToolbar({ hidden }) {
  const selectedId = useBuilderStore((s) => s.selectedId)
  const nodes = useBuilderStore((s) => s.nodes)
  const rootIds = useBuilderStore((s) => s.rootIds)
  const viewport = useBuilderStore((s) => s.viewport)
  const dragActive = useDragStore((s) => s.active)
  const rect = useElementRect(selectedId, nodes, rootIds, viewport)

  const node = selectedId ? nodes[selectedId] : null
  if (hidden || dragActive || !node || !rect) return null

  const doc = { nodes, rootIds }
  const siblings = getSiblings(doc, selectedId)
  const idx = siblings.indexOf(selectedId)
  const hasParent = !!findParent(doc, selectedId)

  const widthEstimate = 300
  const left = Math.max(8, Math.min(rect.left, window.innerWidth - widthEstimate))
  let top = rect.top - 38
  if (top < 54) top = Math.min(window.innerHeight - 40, rect.bottom + 6)

  const store = useBuilderStore.getState()

  return createPortal(
    <motion.div
      key={selectedId}
      data-bld-floating-toolbar
      style={{ top, left }}
      initial={{ opacity: 0, y: 6, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 520, damping: 34, mass: 0.6 }}
      className="flex items-center gap-0.5 rounded-lg border border-white/10 bg-slate-900 px-1.5 py-1 shadow-xl"
    >
      <span className="flex max-w-[150px] items-center gap-1.5 truncate border-r border-white/10 pr-2 text-[10px] font-bold uppercase tracking-wide text-slate-300">
        <UiIcon name={node.icon} className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{node.label}</span>
      </span>
      <div className="flex items-center gap-0.5 pl-1">
        <ToolButton
          icon={ArrowUp}
          label="Move up"
          disabled={idx <= 0}
          onClick={() => useBuilderStore.getState().moveSibling(selectedId, -1)}
        />
        <ToolButton
          icon={ArrowDown}
          label="Move down"
          disabled={idx === -1 || idx >= siblings.length - 1}
          onClick={() => useBuilderStore.getState().moveSibling(selectedId, 1)}
        />
        <ToolButton
          icon={ArrowUpToLine}
          label="Select parent"
          disabled={!hasParent}
          onClick={() => store.selectParent()}
        />
        <ToolButton
          icon={Copy}
          label="Duplicate (Ctrl+D)"
          onClick={() => useBuilderStore.getState().duplicateNode(selectedId)}
        />
        <ToolButton
          icon={Trash2}
          label="Delete (Delete)"
          danger
          onClick={() => useBuilderStore.getState().deleteNode(selectedId)}
        />
      </div>
    </motion.div>,
    document.body,
  )
}
