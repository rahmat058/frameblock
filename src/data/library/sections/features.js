import { icon } from '@/lib/icons'
import { H2, LEAD, EYEBROW, CHECK, imgTag, iconBox } from '../shared.js'

const features = [
  { icon: 'zap', title: 'Lightning fast', text: 'Instant previews and a snappy canvas that keeps up with your ideas.' },
  { icon: 'shield-check', title: 'Secure by default', text: 'Clean exports with no tracking scripts or hidden dependencies.' },
  { icon: 'smartphone', title: 'Fully responsive', text: 'Every section adapts beautifully from mobile to ultrawide displays.' },
  { icon: 'palette', title: 'Design tokens', text: 'Adjust typography, spacing and color with generous presets.' },
  { icon: 'layers', title: 'Composable blocks', text: 'Nest and reorder elements inside containers with drag and drop.' },
  { icon: 'globe', title: 'Host anywhere', text: 'Export a single HTML file and publish it on any static host.' },
]

const card = (f) => `<div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  ${iconBox(f.icon)}
  <h3 class="mt-4 text-lg font-semibold text-slate-900">${f.title}</h3>
  <p class="mt-2 text-sm leading-6 text-slate-600">${f.text}</p>
</div>`

export const featuresDef = {
  kind: 'block',
  id: 'features',
  label: 'Features',
  category: 'sections',
  icon: 'LayoutGrid',
  description: 'Feature overview sections: icon grids, alternating rows, bento layouts and more',
  variants: [
    {
      id: '3-col-icons',
      label: '3-Col Icons',
      icon: 'LayoutGrid',
      description: 'Three features with icon tiles',
      tags: ['features', 'grid', 'icons'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">Features</span>
      <h2 class="${H2} mt-4">Everything you need to ship faster</h2>
      <p class="${LEAD} mt-4">A complete visual toolkit designed to help you launch polished pages without writing code.</p>
    </div>
    <div class="mt-14 grid gap-6 md:grid-cols-3">
      ${features.slice(0, 6).map(card).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: '4-col-cards',
      label: '4-Col Cards',
      icon: 'LayoutGrid',
      description: 'Compact four-column feature cards',
      tags: ['features', 'grid', 'cards'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Why teams choose us</span>
      <h2 class="${H2} mt-4">Built for speed, polish and control</h2>
    </div>
    <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      ${features.slice(0, 4).map((f) => `<div class="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        ${iconBox(f.icon, 'bg-indigo-50 text-indigo-600', 'h-5 w-5')}
        <h3 class="mt-4 text-base font-semibold text-slate-900">${f.title}</h3>
        <p class="mt-1.5 text-sm leading-6 text-slate-600">${f.text}</p>
      </div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'alternating-rows',
      label: 'Alternating Rows',
      icon: 'Rows3',
      description: 'Image and copy rows alternating sides',
      tags: ['features', 'rows', 'image', 'alternating'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl space-y-16 px-4 sm:px-6 lg:px-8">
    <div class="grid items-center gap-10 lg:grid-cols-2">
      <div><span class="${EYEBROW}">Design</span><h2 class="${H2} mt-3">Start from a library that already looks great</h2><p class="${LEAD} mt-4">Choose from dozens of crafted section families, then fine-tune spacing, color and type in seconds.</p><ul class="mt-5 space-y-2 text-sm text-slate-600"><li class="flex items-center gap-2">${CHECK} 100+ conversion-ready demos</li><li class="flex items-center gap-2">${CHECK} Variant switching per block</li></ul></div>
      <div class="overflow-hidden rounded-2xl shadow-lg ring-1 ring-slate-200">${imgTag('feat-alt-1', { w: 900, h: 650, cls: 'h-64 w-full object-cover' })}</div>
    </div>
    <div class="grid items-center gap-10 lg:grid-cols-2">
      <div class="order-2 overflow-hidden rounded-2xl shadow-lg ring-1 ring-slate-200 lg:order-1">${imgTag('feat-alt-2', { w: 900, h: 650, cls: 'h-64 w-full object-cover' })}</div>
      <div class="order-1 lg:order-2"><span class="${EYEBROW}">Workflow</span><h2 class="${H2} mt-3">Edit copy right on the canvas</h2><p class="${LEAD} mt-4">Double-click any headline, paragraph or button to edit it in place — no panels required.</p><ul class="mt-5 space-y-2 text-sm text-slate-600"><li class="flex items-center gap-2">${CHECK} Inline text editing</li><li class="flex items-center gap-2">${CHECK} Undo and redo history</li></ul></div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'checklist',
      label: 'Checklist',
      icon: 'ListChecks',
      description: 'Centered heading with two-column checklist',
      tags: ['features', 'checklist', 'benefits'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
    <span class="${EYEBROW}">Benefits</span>
    <h2 class="${H2} mt-4">Everything included, nothing to configure</h2>
    <p class="${LEAD} mx-auto mt-4 max-w-2xl">From responsive grids to accessible forms, the essentials are baked into every block.</p>
    <div class="mx-auto mt-10 grid max-w-3xl gap-3 text-left sm:grid-cols-2">
      ${['Responsive by default across breakpoints', 'Accessible markup with focus states', 'Consistent spacing and typography scale', 'Editable classes for power users', 'Preview and export share one renderer', 'Undo history for fearless editing'].map((t) => `<div class="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700"><span class="text-emerald-500">${icon('circle-check', 'h-5 w-5 shrink-0')}</span><span>${t}</span></div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'bento-grid',
      label: 'Bento Grid',
      icon: 'LayoutGrid',
      description: 'Asymmetric bento feature tiles',
      tags: ['features', 'bento', 'grid', 'modern'],
      html: `<section class="bg-slate-950 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">Features</span>
      <h2 class="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">One workspace, every building block</h2>
    </div>
    <div class="mt-10 grid gap-4 md:grid-cols-3">
      <div class="rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-600/40 to-violet-600/20 p-6 md:col-span-2">
        <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-indigo-200">${icon('layers', 'h-6 w-6')}</span>
        <h3 class="mt-4 text-xl font-semibold text-white">Drag, drop, done</h3>
        <p class="mt-2 max-w-md text-sm leading-6 text-slate-300">Drop sections anywhere on the page. Nest elements inside containers and reorder with a single drag.</p>
      </div>
      <div class="rounded-2xl border border-white/10 bg-white/5 p-6">
        <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-emerald-300">${icon('palette', 'h-5 w-5')}</span>
        <h3 class="mt-4 text-base font-semibold text-white">Design presets</h3>
        <p class="mt-2 text-sm leading-6 text-slate-400">Type, spacing and color controls with sensible Tailwind defaults.</p>
      </div>
      <div class="rounded-2xl border border-white/10 bg-white/5 p-6">
        <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-amber-300">${icon('eye', 'h-5 w-5')}</span>
        <h3 class="mt-4 text-base font-semibold text-white">Live preview</h3>
        <p class="mt-2 text-sm leading-6 text-slate-400">Check desktop, tablet and mobile before publishing.</p>
      </div>
      <div class="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-800 to-slate-900 p-6 md:col-span-2">
        <div class="flex items-center justify-between gap-6">
          <div>
            <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-fuchsia-300">${icon('code', 'h-5 w-5')}</span>
            <h3 class="mt-4 text-base font-semibold text-white">Clean HTML export</h3>
            <p class="mt-2 text-sm leading-6 text-slate-400">Download a single standalone file with Tailwind classes and zero builder junk.</p>
          </div>
          <span class="hidden rounded-xl bg-slate-950/60 p-4 font-mono text-xs text-emerald-300 sm:block">&lt;section class="…"&gt;<br>&nbsp;&nbsp;…<br>&lt;/section&gt;</span>
        </div>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'icon-side-list',
      label: 'Icon Side List',
      icon: 'List',
      description: 'Sticky heading left, feature rows right',
      tags: ['features', 'list', 'icons', 'sidebar'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid gap-12 lg:grid-cols-5">
      <div class="lg:col-span-2">
        <span class="${EYEBROW}">Platform</span>
        <h2 class="${H2} mt-4">Everything your team needs to launch</h2>
        <p class="${LEAD} mt-4">Purpose-built tools that remove friction from every step between idea and live page.</p>
      </div>
      <div class="space-y-6 lg:col-span-3">
        ${features.map((f) => `<div class="flex gap-4"><div class="shrink-0">${iconBox(f.icon)}</div><div><h3 class="text-base font-semibold text-slate-900">${f.title}</h3><p class="mt-1 text-sm leading-6 text-slate-600">${f.text}</p></div></div>`).join('')}
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'with-image',
      label: 'With Image',
      icon: 'Image',
      description: 'Large image beside a 2×2 feature grid',
      tags: ['features', 'image', 'grid'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid items-center gap-12 lg:grid-cols-2">
      <div class="relative overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-200">${imgTag('feat-image', { w: 1000, h: 800, cls: 'h-[420px] w-full object-cover' })}</div>
      <div>
        <span class="${EYEBROW}">Why it works</span>
        <h2 class="${H2} mt-4">A workspace that feels effortless</h2>
        <p class="${LEAD} mt-4">Spend your time on the message — not on fighting the tool.</p>
        <div class="mt-8 grid gap-6 sm:grid-cols-2">
          ${features.slice(0, 4).map((f) => `<div><span class="text-indigo-600">${icon(f.icon, 'h-5 w-5')}</span><h3 class="mt-2 text-sm font-semibold text-slate-900">${f.title}</h3><p class="mt-1 text-sm leading-6 text-slate-600">${f.text}</p></div>`).join('')}
        </div>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'stats-strip',
      label: 'Stats Strip',
      icon: 'ChartColumn',
      description: 'Feature heading with a statistics strip',
      tags: ['features', 'stats', 'metrics'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">By the numbers</span>
      <h2 class="${H2} mt-4">Momentum your team can feel</h2>
    </div>
    <div class="mt-12 grid gap-6 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 p-8 text-white sm:grid-cols-4 sm:p-10">
      ${[['12k+', 'Teams building'], ['150+', 'Section demos'], ['99.9%', 'Host reliability'], ['4.9/5', 'Customer rating']].map(([v, l]) => `<div class="text-center"><div class="text-3xl font-extrabold sm:text-4xl">${v}</div><div class="mt-1 text-sm text-indigo-100">${l}</div></div>`).join('')}
    </div>
  </div>
</section>`,
    },
  ],
}
