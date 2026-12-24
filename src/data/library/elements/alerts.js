import { icon } from '@/lib/icons'

const category = 'alerts'

export const alertsDef = {
  kind: 'block',
  id: 'alerts',
  label: 'Alert',
  category,
  icon: 'TriangleAlert',
  description: 'Inline messages, callouts and announcement bars',
  variants: [
    {
      id: 'info',
      label: 'Info',
      icon: 'Info',
      description: 'Informational notice',
      tags: ['alert', 'info'],
      html: `<div class="flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-800">
  <span class="text-sky-500">${icon('info', 'h-5 w-5 shrink-0')}</span>
  <p>Your workspace trial ends in 3 days. Upgrade any time to keep your projects.</p>
</div>`,
    },
    {
      id: 'success',
      label: 'Success',
      icon: 'CircleCheck',
      description: 'Confirmation message',
      tags: ['alert', 'success'],
      html: `<div class="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
  <span class="text-emerald-500">${icon('circle-check', 'h-5 w-5 shrink-0')}</span>
  <p>Your changes have been saved. All teammates can see them right away.</p>
</div>`,
    },
    {
      id: 'warning',
      label: 'Warning',
      icon: 'TriangleAlert',
      description: 'Caution message',
      tags: ['alert', 'warning'],
      html: `<div class="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
  <span class="text-amber-500">${icon('triangle-alert', 'h-5 w-5 shrink-0')}</span>
  <p>You have unsaved changes. Publish your page before leaving this screen.</p>
</div>`,
    },
    {
      id: 'error',
      label: 'Error',
      icon: 'CircleAlert',
      description: 'Error message',
      tags: ['alert', 'error', 'danger'],
      html: `<div class="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
  <span class="text-rose-500">${icon('circle-x', 'h-5 w-5 shrink-0')}</span>
  <p>We could not process your payment. Please update your billing details and try again.</p>
</div>`,
    },
    {
      id: 'with-icon',
      label: 'With Icon',
      icon: 'Bell',
      description: 'Feature callout with icon tile',
      tags: ['alert', 'callout', 'icon'],
      html: `<div class="flex items-start gap-4 rounded-2xl border border-indigo-200 bg-indigo-50 p-5">
  <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">${icon('sparkles', 'h-5 w-5')}</span>
  <div>
    <h4 class="text-sm font-semibold text-indigo-900">New: AI copy suggestions</h4>
    <p class="mt-1 text-sm leading-6 text-indigo-800">Generate headlines and section copy right inside the builder — now available on every plan.</p>
    <a href="#" class="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-600">See what's new ${icon('arrow-right', 'h-4 w-4')}</a>
  </div>
</div>`,
    },
    {
      id: 'dismissible',
      label: 'Dismissible',
      icon: 'X',
      description: 'Closable notice (works in preview/export)',
      tags: ['alert', 'dismiss', 'close'],
      html: `<div data-dismissible class="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
  <span class="text-slate-400">${icon('bell', 'h-5 w-5 shrink-0')}</span>
  <div class="flex-1 text-sm text-slate-700">
    <p class="font-semibold text-slate-900">Scheduled maintenance</p>
    <p class="mt-0.5 text-slate-600">The dashboard will be briefly unavailable on Sunday at 02:00 UTC.</p>
  </div>
  <button type="button" data-dismiss aria-label="Dismiss" class="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600">${icon('x', 'h-4 w-4')}</button>
</div>`,
    },
    {
      id: 'soft',
      label: 'Soft',
      icon: 'Info',
      description: 'Pastel soft-fill callout',
      tags: ['alert', 'soft'],
      html: `<div class="rounded-2xl bg-gradient-to-r from-sky-50 via-indigo-50 to-violet-50 p-5">
  <div class="flex items-start gap-3">
    <span class="text-indigo-500">${icon('lightbulb', 'h-5 w-5 shrink-0')}</span>
    <div class="text-sm leading-6 text-slate-700">
      <span class="font-semibold text-slate-900">Pro tip:</span> Double-click any heading or paragraph on the canvas to edit it in place.
    </div>
  </div>
</div>`,
    },
    {
      id: 'banner',
      label: 'Banner',
      icon: 'Megaphone',
      description: 'Full-width announcement banner',
      tags: ['alert', 'banner', 'announcement'],
      html: `<div class="flex flex-col items-center justify-between gap-3 rounded-2xl bg-slate-900 px-5 py-4 text-center sm:flex-row sm:text-left">
  <div class="flex items-center gap-3 text-sm text-slate-200">
    <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300">${icon('megaphone', 'h-4 w-4')}</span>
    <p><span class="font-semibold text-white">Summer launch:</span> Get 25% off annual plans with code <span class="font-mono text-indigo-300">LAUNCH25</span></p>
  </div>
  <button type="button" class="shrink-0 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500">Claim offer</button>
</div>`,
    },
  ],
}
