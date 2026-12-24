import UiIcon from '@/components/ui/UiIcon'

export default function DragOverlayCard({ active }) {
  return (
    <div className="pointer-events-none flex items-center gap-2 rounded-lg border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-xl">
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-50 text-indigo-600">
        <UiIcon name={active?.icon || 'Square'} className="h-3.5 w-3.5" />
      </span>
      <span className="max-w-[200px] truncate">{active?.fullLabel || active?.label || 'Block'}</span>
    </div>
  )
}
