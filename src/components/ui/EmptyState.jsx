import { cn } from '@/lib/cn'
import UiIcon from './UiIcon'

export default function EmptyState({ icon = 'MousePointer', title, text, children, className }) {
  return (
    <div className={cn('flex flex-col items-center justify-center text-center', className)}>
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
        <UiIcon name={icon} className="h-6 w-6" />
      </span>
      {title ? <h3 className="mt-4 text-sm font-semibold text-slate-700">{title}</h3> : null}
      {text ? <p className="mt-1.5 max-w-[230px] text-xs leading-5 text-slate-500">{text}</p> : null}
      {children}
    </div>
  )
}
