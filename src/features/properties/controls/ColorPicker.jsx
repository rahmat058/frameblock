import { BASIC_COLOR_OPTIONS, COLORS, COLOR_SHADES } from '@/data/colors'
import { EXCLUSIVE_GROUPS, tokenizeClasses } from '@/lib/classTools'
import { cn } from '@/lib/cn'

export default function ColorPicker({ kind, label, classes, onToggle }) {
  const exclusiveKey = `${kind}-color`
  const regex = EXCLUSIVE_GROUPS[exclusiveKey]
  const activeCls = tokenizeClasses(classes).find((c) => regex.test(c)) || null
  const basics = BASIC_COLOR_OPTIONS[kind] || []

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{label}</span>
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              'max-w-[112px] truncate font-mono text-[10px]',
              activeCls ? 'text-indigo-600' : 'text-slate-400',
            )}
          >
            {activeCls || 'none'}
          </span>
          {activeCls ? (
            <button
              type="button"
              onClick={() => onToggle(activeCls)}
              className="rounded border border-slate-200 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 transition hover:border-rose-300 hover:text-rose-500"
            >
              Clear
            </button>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap gap-1">
        {basics.map((item) => {
          const active = activeCls === item.cls
          return (
            <button
              key={item.cls}
              type="button"
              title={item.cls}
              aria-label={item.cls}
              aria-pressed={active}
              onClick={() => onToggle(item.cls)}
              className={cn(
                'h-5 w-5 rounded border border-slate-300 transition hover:scale-110',
                active && 'ring-2 ring-slate-900 ring-offset-1',
              )}
              style={{
                backgroundColor:
                  item.swatch === 'transparent'
                    ? 'repeating-conic-gradient(#e2e8f0 0% 25%, #fff 0% 50%) 50% / 8px 8px'
                    : item.swatch,
              }}
            />
          )
        })}
      </div>

      <div className="bld-scroll mt-2 max-h-36 overflow-y-auto rounded-lg border border-slate-200 bg-white p-1.5">
        {COLORS.map((family) => (
          <div key={family.id} className="flex items-center gap-1.5 py-0.5">
            <span className="w-11 shrink-0 truncate text-[10px] text-slate-500">{family.label}</span>
            <div className="flex flex-1 items-center justify-between gap-0.5">
              {COLOR_SHADES.map((shade) => {
                const cls = `${kind}-${family.id}-${shade}`
                const active = activeCls === cls
                return (
                  <button
                    key={shade}
                    type="button"
                    title={cls}
                    aria-label={cls}
                    aria-pressed={active}
                    onClick={() => onToggle(cls)}
                    className={cn(
                      'h-4 w-4 rounded-sm border border-black/10 transition hover:scale-110',
                      active && 'ring-2 ring-slate-900 ring-offset-1',
                    )}
                    style={{ backgroundColor: family.shades[shade] }}
                  />
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
