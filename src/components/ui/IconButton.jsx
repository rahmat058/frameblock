import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import UiIcon from './UiIcon'

const tones = {
  default: 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white',
  subtle: 'border border-transparent text-slate-300 hover:bg-white/10 hover:text-white',
  active: 'border border-indigo-500 bg-indigo-600 text-white hover:bg-indigo-500',
  primary: 'border border-indigo-500 bg-indigo-600 text-white hover:bg-indigo-500',
  success: 'border border-emerald-500 bg-emerald-600 text-white hover:bg-emerald-500',
  danger: 'border border-transparent text-slate-400 hover:bg-rose-500/20 hover:text-rose-300',
}

export default function IconButton({
  icon,
  label,
  text,
  onClick,
  tone = 'default',
  active = false,
  disabled = false,
  className,
  type = 'button',
}) {
  return (
    <motion.button
      type={type}
      title={label}
      aria-label={label}
      aria-pressed={active || undefined}
      disabled={disabled}
      onClick={onClick}
      whileTap={disabled ? undefined : { scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={cn(
        'inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 disabled:cursor-not-allowed disabled:opacity-40',
        tones[active ? 'active' : tone],
        className,
      )}
    >
      <UiIcon name={icon} className="h-4 w-4 shrink-0" />
      {text ? <span className="hidden sm:inline">{text}</span> : null}
    </motion.button>
  )
}
