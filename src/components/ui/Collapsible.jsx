import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'
import UiIcon from './UiIcon'

export default function Collapsible({
  title,
  icon,
  meta,
  open,
  onToggle,
  children,
  className,
  headerClassName,
  dense = false,
}) {
  return (
    <div className={cn('border-b border-slate-200 last:border-b-0', className)}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={cn(
          'flex w-full items-center gap-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 transition hover:bg-slate-50 hover:text-slate-700',
          dense ? 'px-3 py-2' : 'px-4 py-2.5',
          headerClassName,
        )}
      >
        {icon ? <UiIcon name={icon} className="h-3.5 w-3.5 shrink-0" /> : null}
        <span className="flex-1 truncate">{title}</span>
        {meta != null ? (
          <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">
            {meta}
          </span>
        ) : null}
        <ChevronDown className={cn('h-3.5 w-3.5 shrink-0 transition-transform', open ? 'rotate-180' : '')} />
      </button>
      {open ? <div>{children}</div> : null}
    </div>
  )
}
