import { icon } from '@/lib/icons'
import { BTN_PRIMARY, BTN_SECONDARY, ARROW } from '../shared.js'

export const calloutsDef = {
  kind: 'block',
  id: 'callouts',
  label: 'Callout',
  category: 'sections',
  icon: 'Info',
  description: 'Announcement bars, promo banners and notice boxes',
  variants: [
    {
      id: 'announcement-bar',
      label: 'Announcement Bar',
      icon: 'Megaphone',
      description: 'Slim dismissible announcement strip',
      tags: ['callout', 'announcement', 'bar'],
      html: `<div data-dismissible class="bg-slate-900 text-white">
  <div class="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-2 px-4 py-3 text-sm sm:px-6 lg:px-8">
    <span class="flex items-center gap-2 font-semibold">${icon('megaphone', 'h-4 w-4 text-indigo-300')} Builder 2.0 is live</span>
    <span class="text-slate-400">150+ demos, new fonts and variant switching.</span>
    <a href="#" class="inline-flex items-center gap-1 font-semibold text-indigo-300 hover:text-indigo-200">See what's new ${icon('arrow-right', 'h-3.5 w-3.5')}</a>
    <button type="button" data-dismiss aria-label="Dismiss announcement" class="ml-1 rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white">${icon('x', 'h-4 w-4')}</button>
  </div>
</div>`,
    },
    {
      id: 'promo-banner',
      label: 'Promo Banner',
      icon: 'Percent',
      description: 'Gradient promo card with primary action',
      tags: ['callout', 'promo', 'offer', 'banner'],
      html: `<section class="bg-white py-10 sm:py-16">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-10 text-white sm:px-10">
      <div class="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl"></div>
      <div class="relative flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
        <div class="max-w-2xl">
          <span class="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">${icon('percent', 'h-3.5 w-3.5')} Limited offer</span>
          <h2 class="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Save 25% on annual plans this week</h2>
          <p class="mt-3 text-indigo-100">Unlock every section, all fonts and unlimited pages with code <span class="font-mono font-semibold text-white">LAUNCH25</span>.</p>
        </div>
        <a href="#" class="shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50">Claim offer ${ARROW}</a>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'info-callout',
      label: 'Info Callout',
      icon: 'Info',
      description: 'Tinted callout card with icon and actions',
      tags: ['callout', 'info', 'card'],
      html: `<section class="bg-slate-50 py-10 sm:py-16">
  <div class="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col items-start gap-5 rounded-3xl border border-indigo-200 bg-white p-6 shadow-sm sm:flex-row sm:p-8">
      <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white">${icon('lightbulb', 'h-6 w-6')}</span>
      <div class="flex-1">
        <h2 class="text-xl font-semibold text-slate-900">A quicker way to launch your next campaign</h2>
        <p class="mt-2 text-sm leading-6 text-slate-600">Pick a section family, switch to a variant you love, then customise the words and colors. Your page is live before your coffee gets cold.</p>
        <div class="mt-4 flex flex-wrap gap-3">
          <a href="#" class="${BTN_PRIMARY}">Start building ${ARROW}</a>
          <a href="#" class="${BTN_SECONDARY}">Browse sections</a>
        </div>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'cookie-notice',
      label: 'Cookie Notice',
      icon: 'ShieldCheck',
      description: 'Dismissible cookie consent notice',
      tags: ['callout', 'cookie', 'consent', 'notice'],
      html: `<section class="bg-white py-10">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div data-dismissible class="flex flex-col items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:flex-row sm:items-center">
      <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">${icon('shield-check', 'h-5 w-5')}</span>
      <p class="flex-1 text-sm leading-6 text-slate-600"><span class="font-semibold text-slate-900">We value your privacy.</span> We use cookies to understand which pages work best and improve your experience.</p>
      <div class="flex shrink-0 gap-2">
        <button type="button" data-dismiss class="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">Decline</button>
        <button type="button" data-dismiss class="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500">Accept all</button>
      </div>
    </div>
  </div>
</section>`,
    },
  ],
}
