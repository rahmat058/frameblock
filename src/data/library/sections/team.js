import { icon } from '@/lib/icons'
import { H2, LEAD, EYEBROW, imgTag } from '../shared.js'

export const teamDef = {
  kind: 'block',
  id: 'team',
  label: 'Team',
  category: 'sections',
  icon: 'Users',
  description: 'Team grids, avatar lists and member profiles',
  variants: [
    {
      id: 'card-grid',
      label: 'Card Grid',
      icon: 'LayoutGrid',
      description: 'Four member cards with photos and socials',
      tags: ['team', 'people', 'cards', 'grid'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">Our team</span>
      <h2 class="${H2} mt-4">The people behind the builder</h2>
      <p class="${LEAD} mt-4">A small, focused crew of designers and engineers obsessed with great tools.</p>
    </div>
    <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      ${[
        ['Maya Patel', 'Co-founder & CEO', 'maya'],
        ['Jonas Weber', 'Co-founder & CTO', 'jonas'],
        ['Aiko Tanaka', 'Head of Design', 'aiko'],
        ['Luis Ortega', 'Developer Advocate', 'luis'],
      ].map(([name, role, seed]) => `<div class="group rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm">
        <div class="mx-auto h-24 w-24 overflow-hidden rounded-full ring-4 ring-indigo-50">${imgTag(`team-${seed}`, { w: 240, h: 240, cls: 'h-full w-full object-cover' })}</div>
        <h3 class="mt-4 text-base font-semibold text-slate-900">${name}</h3>
        <p class="text-sm text-indigo-600">${role}</p>
        <div class="mt-4 flex justify-center gap-2">
          <a href="#" aria-label="Website" class="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600">${icon('globe', 'h-4 w-4')}</a>
          <a href="#" aria-label="Email" class="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600">${icon('mail', 'h-4 w-4')}</a>
          <a href="#" aria-label="Share profile" class="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600">${icon('share-2', 'h-4 w-4')}</a>
        </div>
      </div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'circular-avatars',
      label: 'Circular Avatars',
      icon: 'CircleUser',
      description: 'Centered avatar row with names',
      tags: ['team', 'avatars', 'simple'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
    <span class="${EYEBROW}">Meet the makers</span>
    <h2 class="${H2} mt-4">Friendly faces, serious craft</h2>
    <div class="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
      ${[['Maya Patel', 'Product', 'maya'], ['Jonas Weber', 'Engineering', 'jonas'], ['Aiko Tanaka', 'Design', 'aiko'], ['Luis Ortega', 'Community', 'luis']].map(([name, role, seed]) => `<div class="flex flex-col items-center">
        <div class="h-24 w-24 overflow-hidden rounded-full ring-4 ring-white shadow-md">${imgTag(`circle-${seed}`, { w: 240, h: 240, cls: 'h-full w-full object-cover' })}</div>
        <h3 class="mt-4 text-sm font-semibold text-slate-900">${name}</h3>
        <p class="text-xs text-slate-500">${role}</p>
      </div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'list',
      label: 'List',
      icon: 'List',
      description: 'Vertical list with avatar, bio and contact',
      tags: ['team', 'list', 'directory'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Leadership</span>
      <h2 class="${H2} mt-4">A team that has built for the web before</h2>
    </div>
    <div class="mt-10 divide-y divide-slate-200 border-y border-slate-200">
      ${[
        ['Maya Patel', 'Co-founder & CEO', 'maya', 'Previously led product at two developer-tool startups. Loves clean typography and strong coffee.'],
        ['Jonas Weber', 'Co-founder & CTO', 'jonas', 'Built design systems used by millions. Obsessed with fast, reliable front-end architecture.'],
        ['Aiko Tanaka', 'Head of Design', 'aiko', 'Illustrator turned product designer. Makes sure every template feels intentional.'],
      ].map(([name, role, seed, bio]) => `<div class="grid gap-4 py-6 sm:grid-cols-[auto_1fr_auto] sm:items-center">
        <div class="h-16 w-16 overflow-hidden rounded-2xl">${imgTag(`list-${seed}`, { w: 160, h: 160, cls: 'h-full w-full object-cover' })}</div>
        <div><h3 class="text-base font-semibold text-slate-900">${name} <span class="font-normal text-slate-500">· ${role}</span></h3><p class="mt-1 text-sm leading-6 text-slate-600">${bio}</p></div>
        <a href="#" class="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600">${icon('mail', 'h-4 w-4')} Contact</a>
      </div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'minimal',
      label: 'Minimal',
      icon: 'Minus',
      description: 'Typographic name list without cards',
      tags: ['team', 'minimal', 'typography'],
      html: `<section class="bg-white py-20 sm:py-28">
  <div class="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
    <p class="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">The studio</p>
    <h2 class="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Small team, wide craft.</h2>
    <div class="mt-10 grid gap-x-10 sm:grid-cols-2">
      ${[['Maya Patel', 'Founder, Product'], ['Jonas Weber', 'Founder, Engineering'], ['Aiko Tanaka', 'Design'], ['Luis Ortega', 'Community']].map(([name, role], i) => `<div class="flex items-baseline justify-between border-b border-slate-200 py-5"><span class="text-lg font-semibold text-slate-900">${name}</span><span class="text-sm text-slate-500">${role}</span><span class="sr-only">${i}</span></div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'with-socials',
      label: 'With Socials',
      icon: 'Share2',
      description: 'Three large profile cards with social row',
      tags: ['team', 'socials', 'cards'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Our people</span>
      <h2 class="${H2} mt-4">Get to know the team</h2>
    </div>
    <div class="mt-10 grid gap-6 md:grid-cols-3">
      ${[
        ['Maya Patel', 'Co-founder & CEO', 'maya', 'Product strategy and making complex things feel obvious.'],
        ['Jonas Weber', 'Co-founder & CTO', 'jonas', 'Engineering quality, performance and developer experience.'],
        ['Aiko Tanaka', 'Head of Design', 'aiko', 'Layout, typography and a healthy obsession with detail.'],
      ].map(([name, role, seed, bio]) => `<div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div class="h-44 overflow-hidden">${imgTag(`social-${seed}`, { w: 800, h: 560, cls: 'h-full w-full object-cover' })}</div>
        <div class="p-5">
          <h3 class="text-base font-semibold text-slate-900">${name}</h3>
          <p class="text-sm text-indigo-600">${role}</p>
          <p class="mt-2 text-sm leading-6 text-slate-600">${bio}</p>
          <div class="mt-4 flex gap-2">
            <a href="#" aria-label="Website" class="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600">${icon('globe', 'h-4 w-4')}</a>
            <a href="#" aria-label="Email" class="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600">${icon('mail', 'h-4 w-4')}</a>
            <a href="#" aria-label="Share" class="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600">${icon('share-2', 'h-4 w-4')}</a>
          </div>
        </div>
      </div>`).join('')}
    </div>
  </div>
</section>`,
    },
  ],
}
