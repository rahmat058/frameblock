import { cn } from '@/lib/cn'

export default function PresetButtonGroup({ label, options, isActive, onToggle, mono = true }) {
  return (
    <div className="mb-2 last:mb-0">
      <div className="mb-1 text-[10px] font-medium text-slate-400">{label}</div>
      <div className="flex flex-wrap gap-1">
        {options.map((opt) => {
          const active = isActive(opt.cls)
          return (
            <button
              key={opt.cls}
              type="button"
              title={opt.title || opt.cls}
              aria-pressed={active}
              onClick={() => onToggle(opt.cls)}
              className={cn(
                'rounded border px-1.5 py-0.5 text-[10px] leading-4 transition',
                mono && 'font-mono',
                active
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-600',
              )}
            >
              {opt.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
