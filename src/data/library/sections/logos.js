import { icon } from '@/lib/icons'
import { H2, LEAD, EYEBROW } from '../shared.js'

const brands = [
  ['Northwind', 'layers'], ['Loop', 'refresh-ccw'], ['Brightpath', 'lightbulb'], ['Kestrel', 'rocket'],
  ['Atlas', 'globe'], ['Vertex', 'target'], ['Meridian', 'compass'], ['Pulse', 'zap'],
]

const wordmark = (name, ic, cls = 'text-slate-400') =>
  `<div class="flex items-center gap-2 ${cls}"><span>${icon(ic, 'h-5 w-5')}</span><span class="text-base font-bold uppercase tracking-wider">${name}</span></div>`

export const logosDef = {
  kind: 'block',
  id: 'logos',
  label: 'Logos',
  category: 'sections',
  icon: 'Building2',
  description: 'Client and partner logo clouds to build trust',
  variants: [
    {
      id: 'logo-cloud',
      label: 'Logo Cloud',
      icon: 'Building2',
      description: 'Heading with an open row of partner logos',
      tags: ['logos', 'clients', 'trust'],
      html: `<section class="bg-white py-12 sm:py-16">
  <div class="mx-auto w-full max-w-6xl px-4 text-center sm:px-6 lg:px-8">
    <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Trusted by forward-thinking teams</p>
    <div class="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
      ${brands.slice(0, 6).map(([n, ic]) => wordmark(n, ic)).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'grid',
      label: 'Grid',
      icon: 'LayoutGrid',
      description: 'Eight logos in a bordered grid',
      tags: ['logos', 'grid', 'clients'],
      html: `<section class="bg-slate-50 py-14 sm:py-20">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Partners</span>
      <h2 class="${H2} mt-4">Companies building with us</h2>
    </div>
    <div class="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
      ${brands.map(([n, ic]) => `<div class="flex h-24 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">${wordmark(n, ic, 'text-slate-400')}</div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'inline-strip',
      label: 'Inline Strip',
      icon: 'Minus',
      description: 'Slim horizontal logo strip between rules',
      tags: ['logos', 'strip', 'compact'],
      html: `<section class="border-y border-slate-200 bg-white py-8">
  <div class="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-5 px-4 sm:px-6 lg:px-8">
    ${brands.slice(0, 5).map(([n, ic]) => wordmark(n, ic)).join('')}
  </div>
</section>`,
    },
    {
      id: 'with-heading',
      label: 'With Heading',
      icon: 'Building2',
      description: 'Centered heading above a boxed logo grid',
      tags: ['logos', 'heading', 'grid'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
    <span class="${EYEBROW}">Customers</span>
    <h2 class="${H2} mt-4">Trusted by teams at every stage</h2>
    <p class="${LEAD} mx-auto mt-4 max-w-xl">From two-person studios to global enterprises, teams use our canvas to launch faster.</p>
    <div class="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-3">
      ${brands.slice(0, 6).map(([n, ic]) => `<div class="flex h-20 items-center justify-center bg-white">${wordmark(n, ic, 'text-slate-400')}</div>`).join('')}
    </div>
  </div>
</section>`,
    },
  ],
}
