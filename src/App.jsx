import { AnimatePresence, motion } from 'motion/react'
import { DndContext, DragOverlay } from '@dnd-kit/core'
import { useBuilderStore } from '@/store/builderStore'
import { useDragStore } from '@/store/dragStore'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useCanvasDnd } from '@/features/canvas/useCanvasDnd'
import { useKeyboardShortcuts } from '@/features/shortcuts/useKeyboardShortcuts'
import Toolbar from '@/features/toolbar/Toolbar'
import Palette from '@/features/palette/Palette'
import CanvasArea from '@/features/canvas/CanvasArea'
import PropertiesPanel from '@/features/properties/PropertiesPanel'
import PreviewModal from '@/features/preview/PreviewModal'
import PageSettingsDialog from '@/features/toolbar/PageSettingsDialog'
import DragOverlayCard from '@/features/canvas/DragOverlayCard'
import Toaster from '@/components/ui/Toaster'

function Footer() {
  return (
    <footer className="relative z-50 flex h-7 shrink-0 items-center justify-center gap-1 border-t border-white/5 bg-slate-950 text-[11px] tracking-wide text-slate-500">
      <span>
        © 2026 <span className="font-semibold text-indigo-400">Frameblock</span> — visual Tailwind
        page builder
      </span>
    </footer>
  )
}

export default function App() {
  const dnd = useCanvasDnd()
  useKeyboardShortcuts()

  const isMobile = useMediaQuery('(max-width: 767px)')
  const panels = useBuilderStore((s) => s.panels)
  const activeDrag = useDragStore((s) => s.active)
  const setPanel = useBuilderStore((s) => s.setPanel)

  const anyDrawerOpen = isMobile && (panels.palette || panels.properties)

  return (
    <div className="flex h-full flex-col overflow-hidden bg-slate-100 font-sans text-slate-900">
      <Toolbar />

      <DndContext
        sensors={dnd.sensors}
        collisionDetection={dnd.collisionDetection}
        autoScroll={false}
        onDragStart={dnd.onDragStart}
        onDragMove={dnd.onDragMove}
        onDragEnd={dnd.onDragEnd}
        onDragCancel={dnd.onDragCancel}
      >
        <div className="relative flex min-h-0 flex-1 overflow-hidden">
          <Palette />
          <CanvasArea />
          <PropertiesPanel />

          <AnimatePresence>
            {anyDrawerOpen ? (
              <motion.button
                key="drawer-backdrop"
                type="button"
                aria-label="Close panels"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => {
                  setPanel('palette', false)
                  setPanel('properties', false)
                }}
                className="fixed inset-x-0 bottom-7 top-[52px] z-30 cursor-default bg-slate-950/40 md:hidden"
              />
            ) : null}
          </AnimatePresence>

          <DragOverlay dropAnimation={null}>
            {activeDrag ? <DragOverlayCard active={activeDrag} /> : null}
          </DragOverlay>
        </div>
      </DndContext>

      <Footer />
      <PreviewModal />
      <PageSettingsDialog />
      <Toaster />
    </div>
  )
}
