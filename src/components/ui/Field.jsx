import { cn } from '@/lib/cn'

export const inputCls =
  'w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100'

export function Field({ label, children, className }) {
  return (
    <label className={cn('block', className)}>
      <span className="mb-1 block text-[11px] font-semibold text-slate-500">{label}</span>
      {children}
    </label>
  )
}

export function TextInput(props) {
  return <input {...props} className={cn(inputCls, props.className)} />
}

export function TextArea(props) {
  return <textarea {...props} className={cn(inputCls, 'resize-y leading-relaxed', props.className)} />
}

export function SelectInput(props) {
  return <select {...props} className={cn(inputCls, 'appearance-none pr-7', props.className)} />
}
