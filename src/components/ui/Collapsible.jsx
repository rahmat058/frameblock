import { AnimatePresence, motion } from 'motion/react'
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
      <motion.button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        whileTap={{ scale: 0.99 }}
        className={cn(
          'flex w-full items-center gap-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700',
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
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
          className="flex shrink-0"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </motion.span>
      </motion.button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
