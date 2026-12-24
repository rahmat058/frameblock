import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { getUiIcon } from '@/lib/uiIcons'

export default function SegmentedControl({ options, value, onChange, className, size = 'md' }) {
  return (
    <div
      role="group"
      className={cn(
        'inline-flex items-center gap-0.5 rounded-lg border border-white/10 bg-white/5 p-0.5',
        className,
      )}
    >
      {options.map((opt) => {
        const Icon = opt.icon ? getUiIcon(opt.icon) : null
        const active = opt.value === value
        return (
          <motion.button
            key={opt.value}
            type="button"
            title={opt.title || opt.label}
            aria-label={opt.title || opt.label}
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className={cn(
              'inline-flex items-center justify-center gap-1 rounded-md text-xs font-semibold transition-colors',
              size === 'sm' ? 'h-7 px-2' : 'h-8 px-2.5',
              active ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white',
            )}
          >
            {Icon ? <Icon className="h-4 w-4" /> : null}
            {opt.text ? <span>{opt.text}</span> : null}
          </motion.button>
        )
      })}
    </div>
  )
}
