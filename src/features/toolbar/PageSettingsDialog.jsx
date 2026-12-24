import Modal from '@/components/ui/Modal'
import { Field, TextInput } from '@/components/ui/Field'
import { FONTS } from '@/data/fonts'
import { useBuilderStore } from '@/store/builderStore'
import { cn } from '@/lib/cn'

export default function PageSettingsDialog() {
  const open = useBuilderStore((s) => s.settingsOpen)
  const page = useBuilderStore((s) => s.page)
  const closeSettings = useBuilderStore((s) => s.closeSettings)
  const setPage = useBuilderStore((s) => s.setPage)
  const commitTransient = useBuilderStore((s) => s.commitTransient)

  return (
    <Modal
      open={open}
      onClose={closeSettings}
      title="Page settings"
      footer={
        <button
          type="button"
          onClick={closeSettings}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
        >
          Done
        </button>
      }
    >
      <div className="space-y-4">
        <Field label="Page title">
          <TextInput
            value={page.title || ''}
            onChange={(e) => setPage({ title: e.target.value }, { transient: true })}
            onBlur={commitTransient}
            placeholder="My Page"
          />
        </Field>

        <div>
          <div className="mb-1.5 text-[11px] font-semibold text-slate-500">Body font</div>
          <div className="grid grid-cols-2 gap-1.5">
            {FONTS.map((font) => {
              const cls = `font-${font.token}`
              const active = page.bodyFont === font.token
              return (
                <button
                  key={font.token}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPage({ bodyFont: font.token })}
                  className={cn(
                    'rounded-lg border px-2.5 py-2 text-left transition',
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
        </div>

        <p className="text-[11px] leading-4 text-slate-500">
          The page title becomes the exported document title. Fonts used in the page are included
          in the exported HTML automatically.
        </p>
      </div>
    </Modal>
  )
}
