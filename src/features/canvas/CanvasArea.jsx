import { ArrowRight, MousePointerClick, Sparkles } from 'lucide-react'
import { useBuilderStore } from '@/store/builderStore'
import { useDragStore } from '@/store/dragStore'
import { STARTER_PAGE, QUICK_STARTS } from '@/data/catalog'
import { CanvasEditingContext, useInlineEditing } from './useInlineEditing'
import CanvasNode from './CanvasNode'
import CanvasBar from './CanvasBar'
import FloatingToolbar from './FloatingToolbar'

const VIEWPORT_WIDTH = {
  desktop: '1280px',
  tablet: '768px',
  mobile: '390px',
}

const workspaceStyle = {
  backgroundImage: 'radial-gradient(circle, rgb(203 213 225 / 0.65) 1px, transparent 1px)',
  backgroundSize: '20px 20px',
}

export default function CanvasArea() {
  const rootIds = useBuilderStore((s) => s.rootIds)
  const viewport = useBuilderStore((s) => s.viewport)
  const pageFont = useBuilderStore((s) => s.page.bodyFont)
  const deselect = useBuilderStore((s) => s.deselect)
  const dropRoot = useDragStore((s) => (s.drop && s.drop.pos === 'root' ? 'root' : undefined))
  const editingApi = useInlineEditing()

  const maxWidth = VIEWPORT_WIDTH[viewport] || '1280px'

  return (
    <CanvasEditingContext.Provider value={editingApi}>
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden bg-slate-100">
        <CanvasBar />

        <div data-bld-scroll className="bld-scroll relative flex-1 overflow-auto" style={workspaceStyle}>
          <div className="mx-auto w-full px-4 py-6 sm:px-6 md:py-10">
            <div
              className="mx-auto w-full transition-[max-width] duration-300"
              style={{ maxWidth }}
            >
              <div className="min-h-[520px] bg-white shadow-xl ring-1 ring-slate-200/80">
                <div
                  data-bld-canvas
                  data-bld-drop={dropRoot}
                  onClick={(e) => {
                    if (e.target === e.currentTarget) deselect()
                  }}
                  className={`min-h-[520px] w-full overflow-x-clip font-${pageFont}`}
                >
                  {rootIds.length === 0 ? (
                    <div className="flex min-h-[520px] flex-col items-center justify-center px-6 py-16 text-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                        <MousePointerClick className="h-7 w-7" />
                      </span>
                      <h3 className="mt-5 text-base font-semibold text-slate-800">Start with a section</h3>
                      <p className="mt-1.5 max-w-sm text-sm leading-6 text-slate-500">
                        Drag a block from the left panel onto the canvas, or add one with a click.
                        Double-click any text to edit it in place.
                      </p>
                      <div className="mt-6 flex flex-wrap justify-center gap-2">
                        {QUICK_STARTS.map((item) => (
                          <button
                            key={`${item.defId}:${item.variantId}`}
                            type="button"
                            onClick={() =>
                              useBuilderStore
                                .getState()
                                .addFromLibrary(
                                  { defId: item.defId, variantId: item.variantId },
                                  null,
                                  'root',
                                )
                            }
                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:text-indigo-600"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => useBuilderStore.getState().addBlocks(STARTER_PAGE)}
                        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-500"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        Load starter page
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    rootIds.map((id) => <CanvasNode key={id} id={id} depth={0} />)
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <FloatingToolbar hidden={!!editingApi.editing} />
      </main>
    </CanvasEditingContext.Provider>
  )
}
