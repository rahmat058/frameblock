import { icon } from '@/lib/icons'

const category = 'overlays'

const btnGhost =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50'
const btnPrimary =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500'

export const overlaysDef = {
  kind: 'block',
  id: 'overlays',
  label: 'Overlay',
  category,
  icon: 'Layers',
  description: 'Accordions, modals, dropdowns, toasts and popovers',
  variants: [
    {
      id: 'accordion-simple',
      label: 'Accordion Simple',
      icon: 'ChevronDown',
      description: 'Single-open FAQ accordion',
      tags: ['overlay', 'accordion', 'faq', 'interactive'],
      html: `<div data-accordion data-accordion-single class="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
  <div data-accordion-item>
    <button type="button" data-accordion-trigger aria-expanded="true" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900">
      <span>What is included in the free plan?</span>
      <span data-accordion-icon class="shrink-0 text-slate-500 transition-transform duration-300 rotate-180">${icon('chevron-down', 'h-4 w-4')}</span>
    </button>
    <div data-accordion-panel class="grid transition-[grid-template-rows] duration-300 ease-out" style="grid-template-rows: 1fr"><div class="overflow-hidden"><div class="px-5 pb-4 text-sm leading-6 text-slate-600">The free plan includes one published page, 20 blocks and unlimited previews. You can upgrade at any time.</div></div></div>
  </div>
  <div data-accordion-item>
    <button type="button" data-accordion-trigger aria-expanded="false" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900">
      <span>Can I use my own domain?</span>
      <span data-accordion-icon class="shrink-0 text-slate-500 transition-transform duration-300">${icon('chevron-down', 'h-4 w-4')}</span>
    </button>
    <div data-accordion-panel class="grid transition-[grid-template-rows] duration-300 ease-out" style="grid-template-rows: 0fr"><div class="overflow-hidden"><div class="px-5 pb-4 text-sm leading-6 text-slate-600">Yes. Add any custom domain and we handle SSL certificates automatically at no extra cost.</div></div></div>
  </div>
  <div data-accordion-item>
    <button type="button" data-accordion-trigger aria-expanded="false" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900">
      <span>Do I need to know how to code?</span>
      <span data-accordion-icon class="shrink-0 text-slate-500 transition-transform duration-300">${icon('chevron-down', 'h-4 w-4')}</span>
    </button>
    <div data-accordion-panel class="grid transition-[grid-template-rows] duration-300 ease-out" style="grid-template-rows: 0fr"><div class="overflow-hidden"><div class="px-5 pb-4 text-sm leading-6 text-slate-600">Not at all. Drag sections onto the canvas, double-click text to edit it, then export clean HTML whenever you are ready.</div></div></div>
  </div>
</div>`,
    },
    {
      id: 'accordion-boxed',
      label: 'Accordion Boxed',
      icon: 'ChevronDown',
      description: 'Individually boxed accordion items',
      tags: ['overlay', 'accordion', 'faq', 'interactive'],
      html: `<div data-accordion class="space-y-3">
  <div data-accordion-item class="rounded-xl border border-slate-200 bg-white shadow-sm">
    <button type="button" data-accordion-trigger aria-expanded="true" class="flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm font-semibold text-slate-900">
      <span>How does billing work?</span>
      <span data-accordion-icon class="text-slate-500 transition-transform duration-300 rotate-180">${icon('chevron-down', 'h-4 w-4')}</span>
    </button>
    <div data-accordion-panel class="grid transition-[grid-template-rows] duration-300 ease-out" style="grid-template-rows: 1fr"><div class="overflow-hidden"><div class="border-t border-slate-100 px-4 py-3 text-sm leading-6 text-slate-600">Plans renew monthly or yearly. You can switch between them at any point and the difference is prorated automatically.</div></div></div>
  </div>
  <div data-accordion-item class="rounded-xl border border-slate-200 bg-white shadow-sm">
    <button type="button" data-accordion-trigger aria-expanded="false" class="flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm font-semibold text-slate-900">
      <span>Can I cancel any time?</span>
      <span data-accordion-icon class="text-slate-500 transition-transform duration-300">${icon('chevron-down', 'h-4 w-4')}</span>
    </button>
    <div data-accordion-panel class="grid transition-[grid-template-rows] duration-300 ease-out" style="grid-template-rows: 0fr"><div class="overflow-hidden"><div class="border-t border-slate-100 px-4 py-3 text-sm leading-6 text-slate-600">Yes — cancel from the billing page in two clicks. Your pages stay live until the end of the billing period.</div></div></div>
  </div>
</div>`,
    },
    {
      id: 'modal-trigger',
      label: 'Modal Trigger',
      icon: 'Square',
      description: 'Button opening a centered dialog',
      tags: ['overlay', 'modal', 'dialog', 'interactive'],
      html: `<div data-modal-root>
  <button type="button" data-modal-open class="${btnPrimary}">${icon('eye', 'h-4 w-4')} Read the announcement</button>
  <div data-modal-overlay class="hidden fixed inset-0 z-50 items-center justify-center bg-slate-900/60 p-4">
    <div data-modal-dialog class="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
      <div class="flex items-start justify-between gap-4">
        <div>
          <span class="text-xs font-semibold uppercase tracking-wider text-indigo-600">What's new</span>
          <h3 class="mt-1 text-lg font-semibold text-slate-900">Version 2.0 is here</h3>
        </div>
        <button type="button" data-modal-close aria-label="Close dialog" class="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600">${icon('x', 'h-4 w-4')}</button>
      </div>
      <p class="mt-3 text-sm leading-6 text-slate-600">We rebuilt the builder from the ground up with a faster canvas, variant switching and a much larger library of sections.</p>
      <div class="mt-6 flex justify-end gap-2">
        <button type="button" data-modal-close class="${btnGhost}">Maybe later</button>
        <button type="button" data-modal-close class="${btnPrimary}">Got it</button>
      </div>
    </div>
  </div>
</div>`,
    },
    {
      id: 'modal-demo',
      label: 'Modal Demo',
      icon: 'Square',
      description: 'Newsletter signup dialog',
      tags: ['overlay', 'modal', 'signup', 'interactive'],
      html: `<div data-modal-root>
  <button type="button" data-modal-open class="${btnGhost}">${icon('send', 'h-4 w-4')} Join the newsletter</button>
  <div data-modal-overlay class="hidden fixed inset-0 z-50 items-center justify-center bg-slate-900/60 p-4">
    <div data-modal-dialog class="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl">
      <span class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">${icon('mail', 'h-5 w-5')}</span>
      <h3 class="mt-4 text-lg font-semibold text-slate-900">Get product updates</h3>
      <p class="mt-1 text-sm text-slate-600">One short email a month. Unsubscribe whenever you like.</p>
      <input type="email" placeholder="you@company.com" class="mt-4 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200">
      <div class="mt-4 flex gap-2">
        <button type="button" data-modal-close class="${btnGhost} flex-1">Cancel</button>
        <button type="button" data-modal-close class="${btnPrimary} flex-1">Subscribe</button>
      </div>
    </div>
  </div>
</div>`,
    },
    {
      id: 'dropdown',
      label: 'Dropdown',
      icon: 'ChevronDown',
      description: 'Dropdown action menu',
      tags: ['overlay', 'dropdown', 'menu', 'interactive'],
      html: `<div data-dropdown class="relative inline-block text-left">
  <button type="button" data-dropdown-toggle class="${btnGhost}">Options ${icon('chevron-down', 'h-4 w-4')}</button>
  <div data-dropdown-menu class="hidden absolute right-0 z-20 mt-2 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
    <a href="#" class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">${icon('eye', 'h-4 w-4 text-slate-400')} View details</a>
    <a href="#" class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">${icon('copy', 'h-4 w-4 text-slate-400')} Duplicate</a>
    <a href="#" class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">${icon('share-2', 'h-4 w-4 text-slate-400')} Share</a>
    <div class="my-1 h-px bg-slate-100"></div>
    <a href="#" class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50">${icon('trash-2', 'h-4 w-4')} Delete</a>
  </div>
</div>`,
    },
    {
      id: 'toast-success',
      label: 'Toast Success',
      icon: 'CircleCheck',
      description: 'Success notification toast',
      tags: ['overlay', 'toast', 'notification', 'interactive'],
      html: `<div data-toast-root class="relative inline-flex">
  <button type="button" data-toast-trigger class="${btnPrimary}">${icon('bell', 'h-4 w-4')} Show success toast</button>
  <div data-toast class="hidden absolute right-0 top-full z-20 mt-2 flex w-72 items-start gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3 shadow-lg">
    <span class="text-emerald-500">${icon('circle-check', 'h-5 w-5 shrink-0')}</span>
    <div class="text-sm"><div class="font-semibold text-slate-900">Changes saved</div><div class="text-slate-600">Your page has been published successfully.</div></div>
  </div>
</div>`,
    },
    {
      id: 'toast-error',
      label: 'Toast Error',
      icon: 'CircleAlert',
      description: 'Error notification toast',
      tags: ['overlay', 'toast', 'notification', 'interactive'],
      html: `<div data-toast-root class="relative inline-flex">
  <button type="button" data-toast-trigger class="${btnGhost}">${icon('bell', 'h-4 w-4')} Show error toast</button>
  <div data-toast class="hidden absolute right-0 top-full z-20 mt-2 flex w-72 items-start gap-3 rounded-xl border border-rose-200 bg-white px-4 py-3 shadow-lg">
    <span class="text-rose-500">${icon('circle-x', 'h-5 w-5 shrink-0')}</span>
    <div class="text-sm"><div class="font-semibold text-slate-900">Upload failed</div><div class="text-slate-600">The file exceeds the 5 MB limit.</div></div>
  </div>
</div>`,
    },
    {
      id: 'popover',
      label: 'Popover',
      icon: 'MessageCircle',
      description: 'Rich popover card',
      tags: ['overlay', 'popover', 'interactive'],
      html: `<div data-dropdown class="relative inline-flex">
  <button type="button" data-dropdown-toggle class="${btnGhost}">${icon('info', 'h-4 w-4')} What's included?</button>
  <div data-dropdown-menu class="hidden absolute left-0 z-20 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
    <div class="flex items-start gap-3">
      <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">${icon('sparkles', 'h-4 w-4')}</span>
      <div>
        <h4 class="text-sm font-semibold text-slate-900">Pro includes everything</h4>
        <p class="mt-1 text-xs leading-5 text-slate-600">Unlimited pages, custom domains, variant switching and priority support from our team.</p>
      </div>
    </div>
  </div>
</div>`,
    },
    {
      id: 'tooltip-style',
      label: 'Tooltip',
      icon: 'Info',
      description: 'Hover tooltip (CSS only)',
      tags: ['overlay', 'tooltip', 'hover'],
      html: `<div class="flex items-center gap-2">
  <span class="group relative inline-flex">
    <button type="button" aria-label="More information" class="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-indigo-300 hover:text-indigo-600">${icon('info', 'h-4 w-4')}</button>
    <span class="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100">Hover to see more</span>
  </span>
  <span class="text-sm text-slate-600">Hover the icon for a tooltip</span>
</div>`,
    },
    {
      id: 'offcanvas-style',
      label: 'Offcanvas Panel',
      icon: 'PanelRight',
      description: 'Slide-over side panel',
      tags: ['overlay', 'offcanvas', 'drawer', 'panel', 'interactive'],
      html: `<div data-modal-root>
  <button type="button" data-modal-open class="${btnGhost}">${icon('panel-right', 'h-4 w-4')} Open side panel</button>
  <div data-modal-overlay class="hidden fixed inset-0 z-50 items-stretch justify-end bg-slate-900/50">
    <aside data-modal-dialog class="flex h-full w-full max-w-sm flex-col bg-white p-6 shadow-2xl">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-semibold text-slate-900">Page settings</h3>
        <button type="button" data-modal-close aria-label="Close panel" class="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600">${icon('x', 'h-4 w-4')}</button>
      </div>
      <p class="mt-4 text-sm leading-6 text-slate-600">A slide-over panel is perfect for filters, settings or notifications without leaving the current page.</p>
      <div class="mt-6 space-y-3">
        <div><label class="text-xs font-medium text-slate-500" for="oc-title">Project name</label><input id="oc-title" type="text" value="My landing page" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"></div>
        <div><label class="text-xs font-medium text-slate-500" for="oc-note">Description</label><textarea id="oc-note" rows="3" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200">A short description of this page.</textarea></div>
      </div>
      <div class="mt-auto flex gap-2 pt-6">
        <button type="button" data-modal-close class="${btnGhost} flex-1">Cancel</button>
        <button type="button" data-modal-close class="${btnPrimary} flex-1">Save</button>
      </div>
    </aside>
  </div>
</div>`,
    },
  ],
}
