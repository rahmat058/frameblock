import { Fragment } from 'react'
import { ChevronRight, MousePointer } from 'lucide-react'
import { useBuilderStore } from '@/store/builderStore'
import { countNodes, getAncestors } from '@/lib/node'

export default function CanvasBar() {
  const nodes = useBuilderStore((s) => s.nodes)
  const rootIds = useBuilderStore((s) => s.rootIds)
  const selectedId = useBuilderStore((s) => s.selectedId)
  const selectNode = useBuilderStore((s) => s.selectNode)

  const count = countNodes(nodes)
  const doc = { nodes, rootIds }
  const chain = selectedId && nodes[selectedId] ? [...getAncestors(doc, selectedId), nodes[selectedId]] : []

  return (
    <div className="flex h-9 shrink-0 items-center gap-1.5 overflow-hidden border-b border-slate-200 bg-white px-4 text-xs text-slate-500">
      <span className="flex shrink-0 items-center gap-1.5">
        <MousePointer className="h-3.5 w-3.5" />
        Canvas
      </span>
      {chain.map((n, i) => (
        <Fragment key={n.id}>
          <ChevronRight className="h-3 w-3 shrink-0 text-slate-300" />
          <button
            type="button"
            onClick={() => selectNode(n.id)}
            className={
              'max-w-[160px] shrink-0 truncate transition ' +
              (i === chain.length - 1 ? 'font-semibold text-indigo-600' : 'hover:text-slate-800')
            }
          >
            {n.label}
          </button>
        </Fragment>
      ))}
      <span className="ml-auto shrink-0 pl-2 text-[11px] text-slate-400">
        {count} element{count === 1 ? '' : 's'}
      </span>
    </div>
  )
}
