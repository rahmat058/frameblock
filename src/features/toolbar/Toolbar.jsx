import { useState } from 'react'
import { Blocks } from 'lucide-react'
import { useBuilderStore } from '@/store/builderStore'
import { useDragStore } from '@/store/dragStore'
import { toast } from '@/store/toastStore'
import { generateFullHTML, slugifyTitle } from '@/lib/html'
import IconButton from '@/components/ui/IconButton'
import ConfirmDialog from '@/components/ui/ConfirmDialog'
import SegmentedControl from '@/components/ui/SegmentedControl'

const VIEWPORTS = [
  { value: 'desktop', icon: 'Monitor', label: 'Desktop (100%)' },
  { value: 'tablet', icon: 'Tablet', label: 'Tablet (768px)' },
  { value: 'mobile', icon: 'Smartphone', label: 'Mobile (390px)' },
]

export default function Toolbar() {
  const panels = useBuilderStore((s) => s.panels)
  const viewport = useBuilderStore((s) => s.viewport)
  const canUndo = useBuilderStore((s) => s.past.length > 0)
  const canRedo = useBuilderStore((s) => s.future.length > 0)
  const hasElements = useBuilderStore((s) => s.rootIds.length > 0)
  const dragActive = useDragStore((s) => s.active)
  const [confirmClear, setConfirmClear] = useState(false)

  const handleClearClick = () => {
    if (!useBuilderStore.getState().rootIds.length) {
      toast('Canvas is already empty', 'info')
      return
    }
    setConfirmClear(true)
  }

  const handleConfirmClear = () => {
    useBuilderStore.getState().clearCanvas()
    setConfirmClear(false)
    toast('Canvas cleared', 'success')
  }

  const handlePreview = () => useBuilderStore.getState().openPreview()

  const handleExport = () => {
    const state = useBuilderStore.getState()
    if (!state.rootIds.length) {
      toast('Add a section before exporting', 'info')
      return
    }
    const html = generateFullHTML(state)
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${slugifyTitle(state.page.title)}.html`
    a.click()
    URL.revokeObjectURL(url)
    toast('HTML exported', 'success')
  }

  const disabled = !!dragActive

  return (
    <>
      <header className="relative z-50 flex h-[52px] shrink-0 items-center gap-1.5 border-b border-white/5 bg-slate-950 px-2.5 sm:px-3">
        <div className="mr-1 flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <Blocks className="h-4 w-4" />
          </span>
          <span className="hidden text-sm font-bold tracking-tight text-white md:inline">
            Frameblock
          </span>
        </div>

        <IconButton
          icon="PanelLeft"
          label="Toggle components panel"
          tone={panels.palette ? 'active' : 'default'}
          active={panels.palette}
          onClick={() => useBuilderStore.getState().togglePanel('palette')}
        />
        <IconButton
          icon="PanelRight"
          label="Toggle properties panel"
          tone={panels.properties ? 'active' : 'default'}
          active={panels.properties}
          onClick={() => useBuilderStore.getState().togglePanel('properties')}
        />

        <div className="ml-auto flex items-center gap-1">
          <div className="hidden items-center gap-1 sm:flex">
            <IconButton
              icon="Undo2"
              label="Undo (Ctrl+Z)"
              disabled={!canUndo || disabled}
              onClick={() => useBuilderStore.getState().undo()}
            />
            <IconButton
              icon="Redo2"
              label="Redo (Ctrl+Y)"
              disabled={!canRedo || disabled}
              onClick={() => useBuilderStore.getState().redo()}
            />
          </div>

          <div className="mx-1 hidden h-5 w-px bg-white/10 sm:block" />

          <div className="hidden sm:block">
            <SegmentedControl
              options={VIEWPORTS}
              value={viewport}
              onChange={(value) => useBuilderStore.getState().setViewport(value)}
            />
          </div>

          <div className="mx-1 hidden h-5 w-px bg-white/10 sm:block" />

          <IconButton
            icon="Settings"
            label="Page settings"
            className="hidden sm:inline-flex"
            onClick={() => useBuilderStore.getState().openSettings()}
          />
          <IconButton
            icon="Eraser"
            label="Clear canvas"
            tone="danger"
            className="hidden sm:inline-flex"
            disabled={!hasElements || disabled}
            onClick={handleClearClick}
          />

          <div className="mx-1 hidden h-5 w-px bg-white/10 sm:block" />

          <IconButton
            icon="Eye"
            label="Preview"
            text="Preview"
            tone="primary"
            disabled={disabled}
            onClick={handlePreview}
          />
          <IconButton
            icon="Download"
            label="Export HTML"
            text="Export"
            tone="success"
            disabled={disabled}
            onClick={handleExport}
          />
        </div>
      </header>

      <ConfirmDialog
        open={confirmClear}
        title="Clear the canvas?"
        message="This removes every element from the page. You can still undo this action."
        confirmLabel="Clear canvas"
        onConfirm={handleConfirmClear}
        onCancel={() => setConfirmClear(false)}
      />
    </>
  )
}
