import { icon } from '@/lib/icons'

const category = 'navigation'

export const navigationDef = {
  kind: 'block',
  id: 'navigation',
  label: 'Navigation',
  category,
  icon: 'Menu',
  description: 'Breadcrumbs, pagination, tabs and step indicators',
  variants: [
    {
      id: 'breadcrumb',
      label: 'Breadcrumb',
      icon: 'ChevronRight',
      description: 'Hierarchical page trail',
      tags: ['navigation', 'breadcrumb'],
      html: `<nav aria-label="Breadcrumb" class="flex items-center gap-2 text-sm text-slate-500">
  <a href="#" class="hover:text-indigo-600">Home</a>
  ${icon('chevron-right', 'h-4 w-4 text-slate-300')}
  <a href="#" class="hover:text-indigo-600">Resources</a>
  ${icon('chevron-right', 'h-4 w-4 text-slate-300')}
  <span class="font-medium text-slate-900">Getting started</span>
</nav>`,
    },
    {
      id: 'pagination-basic',
      label: 'Pagination Basic',
      icon: 'List',
      description: 'Numbered page links',
      tags: ['navigation', 'pagination'],
      html: `<nav aria-label="Pagination" class="flex items-center justify-center gap-1">
  <button type="button" aria-label="Previous page" class="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-400">${icon('chevron-left', 'h-4 w-4')}</button>
  <button type="button" class="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-sm font-semibold text-white">1</button>
  <button type="button" class="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100">2</button>
  <button type="button" class="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100">3</button>
  <span class="px-1 text-slate-400">…</span>
  <button type="button" class="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100">12</button>
  <button type="button" aria-label="Next page" class="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">${icon('chevron-right', 'h-4 w-4')}</button>
</nav>`,
    },
    {
      id: 'pagination-pills',
      label: 'Pagination Pills',
      icon: 'List',
      description: 'Rounded pill pagination',
      tags: ['navigation', 'pagination', 'pills'],
      html: `<nav aria-label="Pagination" class="flex flex-wrap items-center gap-2">
  <button type="button" class="rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50">Previous</button>
  <button type="button" class="rounded-full bg-indigo-600 px-3.5 py-1.5 text-sm font-semibold text-white">1</button>
  <button type="button" class="rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100">2</button>
  <button type="button" class="rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100">3</button>
  <button type="button" class="rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50">Next</button>
</nav>`,
    },
    {
      id: 'tabs-underline',
      label: 'Tabs Underline',
      icon: 'Layers',
      description: 'Interactive underline tabs',
      tags: ['navigation', 'tabs', 'interactive'],
      html: `<div data-tabs>
  <div data-tab-list class="flex gap-6 border-b border-slate-200">
    <button type="button" data-tab-trigger aria-selected="true" class="-mb-px border-b-2 border-transparent pb-3 text-sm font-medium text-slate-500 transition hover:text-slate-800 aria-selected:border-indigo-600 aria-selected:text-indigo-600">Overview</button>
    <button type="button" data-tab-trigger aria-selected="false" class="-mb-px border-b-2 border-transparent pb-3 text-sm font-medium text-slate-500 transition hover:text-slate-800 aria-selected:border-indigo-600 aria-selected:text-indigo-600">Features</button>
    <button type="button" data-tab-trigger aria-selected="false" class="-mb-px border-b-2 border-transparent pb-3 text-sm font-medium text-slate-500 transition hover:text-slate-800 aria-selected:border-indigo-600 aria-selected:text-indigo-600">Pricing</button>
  </div>
  <div class="pt-5 text-sm leading-6 text-slate-600">
    <div data-tab-panel>Build complete landing pages with drag-and-drop sections, live previews and clean HTML export.</div>
    <div data-tab-panel class="hidden">Typography, spacing, colors and fonts — every design control is a click away.</div>
    <div data-tab-panel class="hidden">Start free, upgrade when you grow. Cancel any time with no hidden fees.</div>
  </div>
</div>`,
    },
    {
      id: 'tabs-pills',
      label: 'Tabs Pills',
      icon: 'Layers',
      description: 'Interactive pill tabs',
      tags: ['navigation', 'tabs', 'pills', 'interactive'],
      html: `<div data-tabs>
  <div data-tab-list class="flex flex-wrap gap-2 rounded-xl bg-slate-100 p-1.5">
    <button type="button" data-tab-trigger aria-selected="true" class="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition aria-selected:bg-white aria-selected:text-slate-900 aria-selected:shadow-sm">Monthly</button>
    <button type="button" data-tab-trigger aria-selected="false" class="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition aria-selected:bg-white aria-selected:text-slate-900 aria-selected:shadow-sm">Yearly</button>
    <button type="button" data-tab-trigger aria-selected="false" class="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition aria-selected:bg-white aria-selected:text-slate-900 aria-selected:shadow-sm">Enterprise</button>
  </div>
  <div class="mt-4 text-sm leading-6 text-slate-600">
    <div data-tab-panel>Flexible monthly plans for individuals and small teams starting at $9.</div>
    <div data-tab-panel class="hidden">Save two months when you pay annually — $90 per year per seat.</div>
    <div data-tab-panel class="hidden">Custom limits, SSO and dedicated success management for large organisations.</div>
  </div>
</div>`,
    },
    {
      id: 'vertical-nav',
      label: 'Vertical Nav',
      icon: 'List',
      description: 'Sidebar navigation list',
      tags: ['navigation', 'sidebar', 'menu'],
      html: `<nav class="w-full max-w-xs rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
  <a href="#" class="flex items-center gap-3 rounded-xl bg-indigo-50 px-3 py-2.5 text-sm font-semibold text-indigo-700">${icon('home', 'h-4 w-4')} Dashboard</a>
  <a href="#" class="mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900">${icon('chart-column', 'h-4 w-4')} Analytics</a>
  <a href="#" class="mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900">${icon('folder', 'h-4 w-4')} Projects</a>
  <a href="#" class="mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900">${icon('users', 'h-4 w-4')} Team</a>
  <a href="#" class="mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900">${icon('settings', 'h-4 w-4')} Settings</a>
</nav>`,
    },
    {
      id: 'stepper',
      label: 'Stepper',
      icon: 'ListChecks',
      description: 'Horizontal progress steps',
      tags: ['navigation', 'steps', 'progress'],
      html: `<ol class="flex flex-wrap items-center gap-4 text-sm">
  <li class="flex items-center gap-2 font-medium text-slate-900"><span class="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white">${icon('check', 'h-3.5 w-3.5')}</span> Create account</li>
  <li class="h-px w-10 bg-indigo-200"></li>
  <li class="flex items-center gap-2 font-medium text-slate-900"><span class="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white">${icon('check', 'h-3.5 w-3.5')}</span> Choose plan</li>
  <li class="h-px w-10 bg-slate-200"></li>
  <li class="flex items-center gap-2 font-semibold text-indigo-700"><span class="flex h-6 w-6 items-center justify-center rounded-full border-2 border-indigo-600 text-xs">3</span> Add payment</li>
  <li class="h-px w-10 bg-slate-200"></li>
  <li class="flex items-center gap-2 text-slate-400"><span class="flex h-6 w-6 items-center justify-center rounded-full border border-slate-300 text-xs">4</span> Launch</li>
</ol>`,
    },
    {
      id: 'back-to-top',
      label: 'Back to Top',
      icon: 'ArrowRight',
      description: 'Scroll-to-top button with label',
      tags: ['navigation', 'scroll', 'button'],
      html: `<div class="flex items-center justify-center">
  <button type="button" data-back-to-top class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-indigo-300 hover:text-indigo-600">
    ${icon('arrow-right', 'h-4 w-4 -rotate-90')} Back to top
  </button>
</div>`,
    },
  ],
}
