import { icon } from '@/lib/icons'
import { BTN_PRIMARY, BTN_LIGHT, BTN_GHOST_LIGHT, EYEBROW, H2, imgTag, CHECK, ARROW } from '../shared.js'

export const ctaDef = {
  kind: 'block',
  id: 'cta',
  label: 'CTA',
  category: 'sections',
  icon: 'Megaphone',
  description: 'Call-to-action bands that drive signups and conversions',
  variants: [
    {
      id: 'centered',
      label: 'Centered',
      icon: 'Megaphone',
      description: 'Simple centered call to action',
      tags: ['cta', 'centered', 'conversion'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-4xl px-4 text-center sm:px-6 lg:px-8">
    <h2 class="${H2}">Ready to launch your next page?</h2>
    <p class="mx-auto mt-4 max-w-xl text-lg leading-8 text-slate-600">Join thousands of makers who build faster with a visual canvas and clean Tailwind output.</p>
    <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
      <a href="#" class="${BTN_PRIMARY}">Start building free ${ARROW}</a>
      <a href="#" class="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">Talk to sales</a>
    </div>
    <p class="mt-4 text-sm text-slate-500">No credit card required · Cancel anytime</p>
  </div>
</section>`,
    },
    {
      id: 'gradient',
      label: 'Gradient',
      icon: 'Palette',
      description: 'Bold gradient band with light button',
      tags: ['cta', 'gradient', 'colorful'],
      html: `<section class="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 py-16 sm:py-24">
  <div class="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:flex-row lg:justify-between lg:text-left">
    <div class="max-w-2xl">
      <h2 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">Start building something remarkable today</h2>
      <p class="mt-3 text-lg text-indigo-100">Free forever plan. Upgrade only when you need more pages and custom domains.</p>
    </div>
    <div class="flex shrink-0 flex-wrap justify-center gap-3">
      <a href="#" class="${BTN_LIGHT}">Get started ${ARROW}</a>
      <a href="#" class="${BTN_GHOST_LIGHT}">Book a demo</a>
    </div>
  </div>
</section>`,
    },
    {
      id: 'split-image',
      label: 'Split Image',
      icon: 'Image',
      description: 'Copy and CTA beside a framed image',
      tags: ['cta', 'split', 'image'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid items-center gap-10 rounded-3xl bg-slate-50 p-8 sm:p-12 lg:grid-cols-2">
      <div>
        <span class="${EYEBROW}">Free template pack</span>
        <h2 class="${H2} mt-4">Get 20 ready-made section layouts</h2>
        <p class="mt-4 leading-7 text-slate-600">Download the companion kit and start from proven layouts for SaaS, portfolios and product launches.</p>
        <div class="mt-7 flex flex-wrap gap-3">
          <a href="#" class="${BTN_PRIMARY}">Download the pack ${icon('download', 'h-4 w-4')}</a>
          <a href="#" class="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">Preview layouts</a>
        </div>
      </div>
      <div class="overflow-hidden rounded-2xl shadow-lg ring-1 ring-slate-200">${imgTag('cta-split', { w: 900, h: 600, cls: 'h-64 w-full object-cover' })}</div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'dark-banner',
      label: 'Dark Banner',
      icon: 'Moon',
      description: 'Dark full-width conversion banner',
      tags: ['cta', 'dark', 'banner'],
      html: `<section class="relative overflow-hidden bg-slate-950 py-20 sm:py-24">
  <div class="pointer-events-none absolute left-1/2 top-0 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-indigo-600/25 blur-3xl"></div>
  <div class="relative mx-auto w-full max-w-4xl px-4 text-center sm:px-6 lg:px-8">
    <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">${icon('rocket', 'h-3.5 w-3.5')} Limited launch offer</span>
    <h2 class="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Start composing pages like a designer</h2>
    <p class="mx-auto mt-5 max-w-xl text-lg leading-8 text-slate-400">Get 25% off annual plans and unlock the full section library today.</p>
    <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
      <a href="#" class="${BTN_PRIMARY}">Claim 25% off ${ARROW}</a>
      <a href="#" class="inline-flex items-center justify-center rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10">Compare plans</a>
    </div>
  </div>
</section>`,
    },
    {
      id: 'floating-card',
      label: 'Floating Card',
      icon: 'Layers',
      description: 'Elevated CTA card overlapping a tinted band',
      tags: ['cta', 'card', 'floating'],
      html: `<section class="bg-white pb-16 pt-24 sm:pb-24">
  <div class="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
    <div class="relative overflow-hidden rounded-3xl bg-slate-50 px-6 py-12 shadow-xl ring-1 ring-slate-200 sm:px-12">
      <div class="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-indigo-200/60 blur-2xl"></div>
      <div class="relative flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:text-left">
        <div class="flex-1">
          <h2 class="${H2}">Bring your next idea to life this week</h2>
          <p class="mt-3 text-slate-600">Free to start, delightful to use and effortless to publish. Your first page is minutes away.</p>
        </div>
        <a href="#" class="${BTN_PRIMARY} shrink-0 py-3">Start for free ${ARROW}</a>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'inline-newsletter',
      label: 'Inline Newsletter',
      icon: 'Send',
      description: 'CTA band with inline email signup',
      tags: ['cta', 'newsletter', 'email', 'form'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col items-stretch justify-between gap-8 rounded-3xl bg-indigo-600 px-6 py-10 sm:px-10 lg:flex-row lg:items-center">
      <div class="text-white">
        <h2 class="text-2xl font-bold tracking-tight sm:text-3xl">Stay ahead with monthly updates</h2>
        <p class="mt-2 max-w-md text-sm leading-6 text-indigo-100">New sections, fonts and builder tips — delivered once a month. No spam, ever.</p>
      </div>
      <form class="flex w-full max-w-md flex-col gap-2 sm:flex-row">
        <input type="email" placeholder="you@company.com" class="w-full rounded-lg border-0 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-white">
        <button type="submit" class="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Subscribe ${ARROW}</button>
      </form>
      <ul class="sr-only">
        <li>${CHECK}</li>
      </ul>
    </div>
  </div>
</section>`,
    },
  ],
}
