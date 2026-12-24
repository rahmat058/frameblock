import { icon } from '@/lib/icons'
import { H2, EYEBROW, CHECK } from '../shared.js'

export const newsletterDef = {
  kind: 'block',
  id: 'newsletter',
  label: 'Newsletter',
  category: 'sections',
  icon: 'Send',
  description: 'Email capture forms in inline, split and banner layouts',
  variants: [
    {
      id: 'inline',
      label: 'Inline',
      icon: 'Send',
      description: 'Centered inline email signup',
      tags: ['newsletter', 'signup', 'email', 'form'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-2xl px-4 text-center sm:px-6 lg:px-8">
    <span class="${EYEBROW}">${icon('send', 'h-3.5 w-3.5')} Newsletter</span>
    <h2 class="${H2} mt-4">Product updates, once a month</h2>
    <p class="mt-4 text-lg leading-8 text-slate-600">New sections, font pairings and practical guides — no noise, no spam.</p>
    <form class="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row">
      <input type="email" placeholder="you@company.com" class="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200">
      <button type="submit" class="inline-flex shrink-0 items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500">Subscribe</button>
    </form>
    <ul class="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-slate-500">
      <li class="flex items-center gap-1.5">${CHECK} 12,000+ subscribers</li>
      <li class="flex items-center gap-1.5">${CHECK} Unsubscribe anytime</li>
    </ul>
  </div>
</section>`,
    },
    {
      id: 'split-card',
      label: 'Split Card',
      icon: 'Layers',
      description: 'Two-column card with copy and form',
      tags: ['newsletter', 'split', 'card'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
    <div class="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:grid-cols-2">
      <div class="bg-gradient-to-br from-indigo-600 to-violet-600 p-8 text-white sm:p-10">
        <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">${icon('mail', 'h-6 w-6')}</span>
        <h2 class="mt-6 text-3xl font-bold tracking-tight">Stay in the loop</h2>
        <p class="mt-3 text-indigo-100">Join our monthly digest for product news, fresh templates and behind-the-scenes notes.</p>
        <p class="mt-6 text-sm text-indigo-200">Sent on the first Tuesday of every month.</p>
      </div>
      <div class="p-8 sm:p-10">
        <form>
          <label class="text-sm font-medium text-slate-700" for="nl-split-email">Email address</label>
          <input id="nl-split-email" type="email" placeholder="you@company.com" class="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200">
          <div class="mt-4 flex items-start gap-3">
            <input id="nl-split-check" type="checkbox" class="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600">
            <label for="nl-split-check" class="text-xs leading-5 text-slate-500">I agree to receive occasional marketing emails. Read our privacy policy.</label>
          </div>
          <button type="submit" class="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Subscribe ${icon('arrow-right', 'h-4 w-4')}</button>
        </form>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'banner',
      label: 'Banner',
      icon: 'Megaphone',
      description: 'Gradient email capture banner',
      tags: ['newsletter', 'banner', 'gradient'],
      html: `<section class="bg-slate-950 py-14 sm:py-20">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col items-center justify-between gap-8 rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-10 text-white sm:px-10 lg:flex-row">
      <div class="max-w-xl text-center lg:text-left">
        <span class="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">${icon('bell', 'h-3.5 w-3.5')} Weekly digest</span>
        <h2 class="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">Practical tips for better landing pages</h2>
        <p class="mt-2 text-sm leading-6 text-indigo-100">Short, useful emails. No fluff. Unsubscribe in one click.</p>
      </div>
      <form class="flex w-full max-w-md flex-col gap-2 sm:flex-row">
        <input type="email" placeholder="you@company.com" class="w-full rounded-lg border-0 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-white">
        <button type="submit" class="inline-flex shrink-0 items-center justify-center rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Join free</button>
      </form>
    </div>
  </div>
</section>`,
    },
  ],
}
