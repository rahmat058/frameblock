import { useDraggable } from '@dnd-kit/core'
import { motion } from 'motion/react'
import { useBuilderStore } from '@/store/builderStore'
import { useDragStore } from '@/store/dragStore'
import { cn } from '@/lib/cn'
import UiIcon from '@/components/ui/UiIcon'

export default function PaletteTile({ tile, onAdded }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette:${tile.key}`,
    data: {
      source: 'palette',
      defId: tile.defId,
      variantId: tile.variantId,
      label: tile.label,
      fullLabel: tile.fullLabel,
      icon: tile.icon,
    },
  })

  const handleAdd = () => {
    const drag = useDragStore.getState()
    if (drag.active || Date.now() - drag.justDraggedAt < 220) return
    const store = useBuilderStore.getState()
    const selected = store.selectedId ? store.nodes[store.selectedId] : null
    let targetId = null
    let pos = 'root'
    if (selected) {
      if (selected.kind === 'element' && selected.isContainer) {
        targetId = selected.id
        pos = 'inside'
      } else {
        targetId = selected.id
        pos = 'after'
      }
    }
    const newId = store.addFromLibrary(
      { defId: tile.defId, variantId: tile.variantId },
      targetId,
      pos,
    )
    if (newId) {
      onAdded?.(newId)
      requestAnimationFrame(() => {
        const el = document.querySelector(`[data-bld-id="${newId}"]`)
        el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
      })
    }
  }

  return (
    <motion.button
      type="button"
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={handleAdd}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 520, damping: 30, mass: 0.5 }}
      title={tile.description ? `${tile.fullLabel} — ${tile.description}` : tile.fullLabel}
      aria-label={`Add ${tile.fullLabel}`}
      className={cn(
        'flex cursor-grab flex-col items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-1.5 py-2 text-center text-[11px] font-medium leading-tight text-slate-600 shadow-sm transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 active:cursor-grabbing',
        isDragging && 'opacity-40',
      )}
    >
      <UiIcon name={tile.icon} className="h-4 w-4 shrink-0 text-slate-400" />
      <span className="w-full truncate">{tile.label}</span>
    </motion.button>
  )
}
