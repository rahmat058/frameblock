import { icon } from '@/lib/icons'
import { H2, LEAD, EYEBROW } from '../shared.js'

export const statsDef = {
  kind: 'block',
  id: 'stats',
  label: 'Stats',
  category: 'sections',
  icon: 'ChartColumn',
  description: 'Metric bands and counters that add credibility',
  variants: [
    {
      id: 'dark-counters',
      label: 'Dark Counters',
      icon: 'Moon',
      description: 'Four dark stat blocks with icons',
      tags: ['stats', 'dark', 'counters'],
      html: `<section class="bg-slate-950 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-2 gap-8 lg:grid-cols-4">
      ${[
        ['circle-check', '150+', 'Projects completed'],
        ['users', '1,200+', 'Happy customers'],
        ['headphones', '24/7', 'Support coverage'],
        ['award', '15+', 'Industry awards'],
      ].map(([ic, v, l]) => `<div class="text-center">
        <span class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-indigo-300">${icon(ic, 'h-6 w-6')}</span>
        <div class="mt-4 text-3xl font-extrabold text-white sm:text-4xl">${v}</div>
        <div class="mt-1 text-sm text-slate-400">${l}</div>
      </div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'gradient',
      label: 'Gradient',
      icon: 'Palette',
      description: 'Vibrant gradient stats band',
      tags: ['stats', 'gradient', 'colorful'],
      html: `<section class="bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
    <h2 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">Numbers that speak for themselves</h2>
    <p class="mx-auto mt-3 max-w-xl text-indigo-100">Real results from teams building with our canvas every day.</p>
    <div class="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
      ${[['98%', 'Customer satisfaction'], ['12k+', 'Active teams'], ['2.4M', 'Pages published']].map(([v, l]) => `<div class="rounded-2xl border border-white/20 bg-white/10 px-6 py-8"><div class="text-4xl font-extrabold text-white">${v}</div><div class="mt-1 text-sm text-indigo-100">${l}</div></div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'card-grid',
      label: 'Card Grid',
      icon: 'LayoutGrid',
      description: 'Stat cards with icons on a light background',
      tags: ['stats', 'cards', 'grid'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">By the numbers</span>
      <h2 class="${H2} mt-4">Built to help you move faster</h2>
    </div>
    <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      ${[
        ['zap', '99.9%', 'Uptime', 'Reliable infrastructure behind every published page.'],
        ['trending-up', '+32%', 'Avg. conversion lift', 'Measured across relaunched landing pages.'],
        ['clock', '10 min', 'Time to first page', 'From blank canvas to export-ready in minutes.'],
        ['globe', '140+', 'Countries', 'Teams publishing from every corner of the world.'],
      ].map(([ic, v, l, d]) => `<div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">${icon(ic, 'h-5 w-5')}</span>
        <div class="mt-4 text-3xl font-bold tracking-tight text-slate-900">${v}</div>
        <div class="mt-0.5 text-sm font-semibold text-slate-700">${l}</div>
        <p class="mt-2 text-xs leading-5 text-slate-500">${d}</p>
      </div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'icon-split',
      label: 'Icon Split',
      icon: 'Layers',
      description: 'Heading beside a list of icon stats',
      tags: ['stats', 'split', 'icons'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid gap-12 lg:grid-cols-2 lg:items-center">
      <div>
        <span class="${EYEBROW}">Why it matters</span>
        <h2 class="${H2} mt-4">Confidence for every team that ships</h2>
        <p class="${LEAD} mt-4">Numbers from thousands of live pages give you a clear picture of what works.</p>
      </div>
      <div class="space-y-6">
        ${[
          ['target', '150+ section demos', 'Ready-to-use layouts for every stage of the funnel.'],
          ['shield-check', '99.9% reliability', 'Your exported pages load fast on any static host.'],
          ['lightbulb', '4.9/5 satisfaction', 'Rated for simplicity and speed by real customers.'],
          ['users', '12,000+ teams', 'Startups, agencies and enterprises build with us.'],
        ].map(([ic, title, text]) => `<div class="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">${icon(ic, 'h-6 w-6')}</span>
          <div><div class="text-lg font-bold text-slate-900">${title}</div><div class="text-sm text-slate-500">${text}</div></div>
        </div>`).join('')}
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'compact-bar',
      label: 'Compact Bar',
      icon: 'Minus',
      description: 'Slim horizontal stats strip',
      tags: ['stats', 'strip', 'compact'],
      html: `<section class="border-y border-slate-200 bg-white py-10">
  <div class="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-around gap-6 px-4 sm:px-6 lg:px-8">
    ${[['12k+', 'Teams'], ['150+', 'Sections'], ['2.4M', 'Pages'], ['99.9%', 'Uptime'], ['4.9/5', 'Rating']].map(([v, l], i) => `<div class="flex items-center gap-4">${i > 0 ? '<span class="hidden h-8 w-px bg-slate-200 lg:block"></span>' : ''}<div><div class="text-2xl font-extrabold text-slate-900">${v}</div><div class="text-xs font-medium uppercase tracking-wider text-slate-500">${l}</div></div></div>`).join('')}
  </div>
</section>`,
    },
  ],
}
