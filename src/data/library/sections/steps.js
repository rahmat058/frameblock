import { icon } from '@/lib/icons'
import { H2, LEAD, EYEBROW } from '../shared.js'

const steps = [
  { icon: 'search', title: 'Discover', text: 'Browse 150+ section demos across 19 families to find the perfect starting point.' },
  { icon: 'palette', title: 'Customise', text: 'Edit copy inline and fine-tune fonts, spacing and color with one-click presets.' },
  { icon: 'layers', title: 'Compose', text: 'Drag, nest and reorder blocks to shape the page exactly how you imagine it.' },
  { icon: 'rocket', title: 'Launch', text: 'Preview across devices and export clean, production-ready HTML in one click.' },
]

export const stepsDef = {
  kind: 'block',
  id: 'steps',
  label: 'Steps',
  category: 'sections',
  icon: 'ListOrdered',
  description: 'Process, workflow and timeline sections',
  variants: [
    {
      id: 'numbered-cards',
      label: 'Numbered Cards',
      icon: 'LayoutGrid',
      description: 'Four step cards with large numbers',
      tags: ['steps', 'process', 'cards'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">How it works</span>
      <h2 class="${H2} mt-4">From idea to live page in four steps</h2>
    </div>
    <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      ${steps.map((s, i) => `<div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div class="flex items-center justify-between">
          <span class="text-sm font-bold text-indigo-600">0${i + 1}</span>
          <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">${icon(s.icon, 'h-5 w-5')}</span>
        </div>
        <h3 class="mt-5 text-base font-semibold text-slate-900">${s.title}</h3>
        <p class="mt-2 text-sm leading-6 text-slate-600">${s.text}</p>
      </div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'horizontal-steps',
      label: 'Horizontal Steps',
      icon: 'ArrowRight',
      description: 'Connected numbered steps in a row',
      tags: ['steps', 'horizontal', 'process'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Workflow</span>
      <h2 class="${H2} mt-4">A simple path to publish</h2>
    </div>
    <ol class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      ${steps.map((s, i) => `<li class="relative">
        <div class="flex items-center gap-3">
          <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">${i + 1}</span>
          ${i < steps.length - 1 ? '<span class="hidden h-px flex-1 bg-indigo-200 lg:block"></span>' : ''}
        </div>
        <h3 class="mt-4 text-base font-semibold text-slate-900">${s.title}</h3>
        <p class="mt-1.5 text-sm leading-6 text-slate-600">${s.text}</p>
      </li>`).join('')}
    </ol>
  </div>
</section>`,
    },
    {
      id: 'vertical-timeline',
      label: 'Vertical Timeline',
      icon: 'List',
      description: 'Vertical line with milestones',
      tags: ['steps', 'timeline', 'vertical'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Roadmap</span>
      <h2 class="${H2} mt-4">How we got here — and where we are going</h2>
    </div>
    <ol class="mt-10 space-y-0">
      ${[
        ['2019', 'The first canvas', 'A tiny internal tool for prototyping landing pages faster.'],
        ['2022', 'The section library', 'We started crafting reusable, conversion-tested layouts.'],
        ['2024', 'Variant switching', 'Every block gained multiple styles with instant swapping.'],
        ['2026', 'Builder 2.0', 'A full React rebuild with Tailwind output and 200+ demos.'],
      ].map(([year, title, text], i, arr) => `<li class="relative flex gap-6 pb-10 ${i === arr.length - 1 ? 'pb-0' : ''}">
        <div class="flex flex-col items-center">
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-indigo-600 bg-white text-xs font-bold text-indigo-600">${String(i + 1).padStart(2, '0')}</span>
          ${i < arr.length - 1 ? '<span class="mt-1 w-px flex-1 bg-slate-200"></span>' : ''}
        </div>
        <div class="pt-1"><span class="text-xs font-semibold uppercase tracking-wider text-indigo-600">${year}</span><h3 class="mt-1 text-lg font-semibold text-slate-900">${title}</h3><p class="mt-1 text-sm leading-6 text-slate-600">${text}</p></div>
      </li>`).join('')}
    </ol>
  </div>
</section>`,
    },
    {
      id: 'zigzag',
      label: 'Zigzag',
      icon: 'Layers',
      description: 'Alternating numbered rows',
      tags: ['steps', 'zigzag', 'alternating'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8">
    ${steps.slice(0, 4).map((s, i) => `<div class="grid items-center gap-6 sm:grid-cols-[auto_1fr] ${i % 2 === 1 ? 'sm:[direction:rtl]' : ''}">
      <div class="flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 [direction:ltr]">
        <span class="text-3xl font-extrabold text-indigo-600">${i + 1}</span>
      </div>
      <div class="[direction:ltr] ${i % 2 === 1 ? 'sm:text-right' : ''}">
        <h3 class="text-xl font-semibold text-slate-900">${s.title}</h3>
        <p class="mt-1.5 text-sm leading-6 text-slate-600">${s.text}</p>
      </div>
    </div>`).join('')}
  </div>
</section>`,
    },
    {
      id: 'icon-timeline',
      label: 'Icon Timeline',
      icon: 'Clock',
      description: 'Icon milestones connected by a line',
      tags: ['steps', 'timeline', 'icons'],
      html: `<section class="bg-slate-950 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">Process</span>
      <h2 class="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">Four focused stages, zero friction</h2>
    </div>
    <div class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      ${steps.map((s, i) => `<div class="relative">
        <div class="flex items-center gap-3">
          <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">${icon(s.icon, 'h-6 w-6')}</span>
          ${i < steps.length - 1 ? '<span class="hidden h-px flex-1 bg-white/10 lg:block"></span>' : ''}
        </div>
        <h3 class="mt-4 text-base font-semibold text-white">${s.title}</h3>
        <p class="mt-1.5 text-sm leading-6 text-slate-400">${s.text}</p>
      </div>`).join('')}
    </div>
  </div>
</section>`,
    },
  ],
}
