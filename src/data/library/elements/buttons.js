import { icon } from '@/lib/icons'

const category = 'buttons'

const btnBase =
  'inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'

export const buttonsDefs = [
  {
    kind: 'element', id: 'btn-primary', label: 'Primary', category, icon: 'MousePointerClick',
    description: 'Solid brand button', tag: 'button',
    defaultClasses: `${btnBase} bg-indigo-600 text-white shadow-sm hover:bg-indigo-500`,
    defaultContent: 'Get started', attrs: { type: 'button' },
  },
  {
    kind: 'element', id: 'btn-secondary', label: 'Secondary', category, icon: 'MousePointerClick',
    description: 'Neutral solid button', tag: 'button',
    defaultClasses: `${btnBase} bg-slate-900 text-white shadow-sm hover:bg-slate-800`,
    defaultContent: 'Learn more', attrs: { type: 'button' },
  },
  {
    kind: 'element', id: 'btn-dark', label: 'Dark', category, icon: 'MousePointerClick',
    description: 'Dark button', tag: 'button',
    defaultClasses: `${btnBase} bg-slate-800 text-white shadow-sm hover:bg-slate-700`,
    defaultContent: 'Continue', attrs: { type: 'button' },
  },
  {
    kind: 'element', id: 'btn-success', label: 'Success', category, icon: 'MousePointerClick',
    description: 'Positive action button', tag: 'button',
    defaultClasses: `${btnBase} bg-emerald-600 text-white shadow-sm hover:bg-emerald-500`,
    defaultContent: 'Save changes', attrs: { type: 'button' },
  },
  {
    kind: 'element', id: 'btn-danger', label: 'Danger', category, icon: 'MousePointerClick',
    description: 'Destructive action button', tag: 'button',
    defaultClasses: `${btnBase} bg-rose-600 text-white shadow-sm hover:bg-rose-500`,
    defaultContent: 'Delete', attrs: { type: 'button' },
  },
  {
    kind: 'element', id: 'btn-outline', label: 'Outline', category, icon: 'Square',
    description: 'Outlined button', tag: 'button',
    defaultClasses: `${btnBase} border border-indigo-600 text-indigo-600 hover:bg-indigo-50`,
    defaultContent: 'View details', attrs: { type: 'button' },
  },
  {
    kind: 'element', id: 'btn-ghost', label: 'Ghost', category, icon: 'MousePointerClick',
    description: 'Quiet text button', tag: 'button',
    defaultClasses: `${btnBase} text-slate-700 hover:bg-slate-100`,
    defaultContent: 'Cancel', attrs: { type: 'button' },
  },
  {
    kind: 'element', id: 'btn-soft', label: 'Soft', category, icon: 'MousePointerClick',
    description: 'Tinted soft button', tag: 'button',
    defaultClasses: `${btnBase} bg-indigo-50 text-indigo-700 hover:bg-indigo-100`,
    defaultContent: 'Upgrade plan', attrs: { type: 'button' },
  },
  {
    kind: 'element', id: 'btn-pill', label: 'Pill', category, icon: 'MousePointerClick',
    description: 'Fully rounded button', tag: 'button',
    defaultClasses: 'inline-flex items-center justify-center rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500',
    defaultContent: 'Join the waitlist', attrs: { type: 'button' },
  },
  {
    kind: 'element', id: 'btn-sm', label: 'Small', category, icon: 'MousePointerClick',
    description: 'Compact button', tag: 'button',
    defaultClasses: 'inline-flex items-center justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500',
    defaultContent: 'Add', attrs: { type: 'button' },
  },
  {
    kind: 'element', id: 'btn-lg', label: 'Large', category, icon: 'MousePointerClick',
    description: 'Prominent button', tag: 'button',
    defaultClasses: 'inline-flex items-center justify-center rounded-xl bg-indigo-600 px-7 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-indigo-500',
    defaultContent: 'Start free trial', attrs: { type: 'button' },
  },
  {
    kind: 'block',
    id: 'icon-buttons',
    label: 'Icon Buttons',
    category,
    icon: 'MousePointerClick',
    description: 'Buttons with icons and groups',
    variants: [
      {
        id: 'with-icon',
        label: 'With Icon',
        icon: 'Sparkles',
        description: 'Button with leading icon',
        tags: ['button', 'icon'],
        html: `<button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500">
  <span>Explore docs</span>${icon('arrow-right', 'h-4 w-4')}
</button>`,
      },
      {
        id: 'icon-only',
        label: 'Icon Only',
        icon: 'Square',
        description: 'Round icon action buttons',
        tags: ['button', 'icon'],
        html: `<div class="flex items-center gap-2">
  <button type="button" aria-label="Search" class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600">${icon('search', 'h-4 w-4')}</button>
  <button type="button" aria-label="Like" class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-rose-300 hover:text-rose-600">${icon('heart', 'h-4 w-4')}</button>
  <button type="button" aria-label="Share" class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600">${icon('share-2', 'h-4 w-4')}</button>
</div>`,
      },
      {
        id: 'button-group',
        label: 'Button Group',
        icon: 'Layers',
        description: 'Joined segmented buttons',
        tags: ['button', 'group'],
        html: `<div class="inline-flex overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
  <button type="button" class="px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50">Monthly</button>
  <button type="button" class="border-l border-slate-200 bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">Yearly</button>
  <button type="button" class="border-l border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50">Lifetime</button>
</div>`,
      },
    ],
  },
]
