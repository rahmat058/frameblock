import { findDefById } from '@/data/library'
import { useBuilderStore } from '@/store/builderStore'
import { cn } from '@/lib/cn'
import UiIcon from '@/components/ui/UiIcon'

export default function VariantPicker({ node }) {
  const def = findDefById(node.defId)
  if (!def || def.kind !== 'block' || def.variants.length < 2) return null

  return (
    <div className="space-y-2">
      <p className="text-[11px] leading-4 text-slate-500">
        Switch to another demo of <span className="font-semibold text-slate-700">{def.label}</span>.
        This replaces the block content and can be undone.
      </p>
      <div className="grid grid-cols-2 gap-1.5">
        {def.variants.map((variant) => {
          const active = variant.id === node.variantId
          return (
            <button
              key={variant.id}
              type="button"
              title={variant.description || variant.label}
              aria-pressed={active}
              onClick={() => useBuilderStore.getState().setVariant(node.id, variant.id)}
              className={cn(
                'flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-left text-[11px] font-medium transition',
                active
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-600',
              )}
            >
              <UiIcon name={variant.icon || def.icon} className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{variant.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
