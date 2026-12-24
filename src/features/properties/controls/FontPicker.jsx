import { FONTS } from '@/data/fonts'
import { hasClass } from '@/lib/classTools'
import { cn } from '@/lib/cn'

export default function FontPicker({ classes, onToggle }) {
  return (
    <div className="grid grid-cols-2 gap-1.5">
      {FONTS.map((font) => {
        const cls = `font-${font.token}`
        const active = hasClass(classes, cls)
        return (
          <button
            key={font.token}
            type="button"
            title={`Apply ${font.label}`}
            aria-pressed={active}
            onClick={() => onToggle(cls)}
            className={cn(
              'rounded-lg border px-2 py-1.5 text-left transition',
              active
                ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300',
            )}
          >
            <span className={cn('block truncate text-xs', cls)}>{font.label}</span>
            <span className="mt-0.5 block text-[10px] text-slate-400">{font.token}</span>
          </button>
        )
      })}
    </div>
  )
}
