import { icon } from '@/lib/icons'
import { H2, LEAD, EYEBROW, imgTag, avatarTag, BTN_PRIMARY } from '../shared.js'

const posts = [
  { seed: 'blog-1', cat: 'Guides', title: 'How to launch a landing page in a single afternoon', meta: '6 min read', date: 'Mar 12, 2026' },
  { seed: 'blog-2', cat: 'Design', title: 'Seven typography pairings that always look polished', meta: '4 min read', date: 'Mar 04, 2026' },
  { seed: 'blog-3', cat: 'Growth', title: 'The anatomy of a high-converting hero section', meta: '8 min read', date: 'Feb 22, 2026' },
  { seed: 'blog-4', cat: 'Product', title: 'What is new in Builder 2.0: variants, fonts and more', meta: '5 min read', date: 'Feb 10, 2026' },
]

export const blogDef = {
  kind: 'block',
  id: 'blog',
  label: 'Blog',
  category: 'sections',
  icon: 'Newspaper',
  description: 'Article grids, featured stories and editorial lists',
  variants: [
    {
      id: 'card-grid',
      label: 'Card Grid',
      icon: 'LayoutGrid',
      description: 'Three article cards with cover images',
      tags: ['blog', 'articles', 'cards', 'grid'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div class="max-w-2xl">
        <span class="${EYEBROW}">From the blog</span>
        <h2 class="${H2} mt-4">Fresh ideas for building better pages</h2>
      </div>
      <a href="#" class="text-sm font-semibold text-indigo-600 hover:text-indigo-500">View all posts →</a>
    </div>
    <div class="mt-10 grid gap-6 md:grid-cols-3">
      ${posts.slice(0, 3).map((p) => `<article class="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div class="aspect-[16/10] overflow-hidden">${imgTag(p.seed, { w: 800, h: 500, cls: 'h-full w-full object-cover transition duration-300 group-hover:scale-105' })}</div>
        <div class="p-5">
          <div class="flex items-center gap-2 text-xs text-slate-500"><span class="font-semibold text-indigo-600">${p.cat}</span><span>·</span><span>${p.date}</span></div>
          <h3 class="mt-2 text-base font-semibold leading-6 text-slate-900 group-hover:text-indigo-600">${p.title}</h3>
          <p class="mt-2 text-sm leading-6 text-slate-600">Practical takeaways you can apply to your next page today.</p>
          <div class="mt-4 flex items-center justify-between text-xs text-slate-500"><span>${p.meta}</span><span class="inline-flex items-center gap-1 font-semibold text-indigo-600">Read ${icon('arrow-right', 'h-3.5 w-3.5')}</span></div>
        </div>
      </article>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'featured-list',
      label: 'Featured + List',
      icon: 'Newspaper',
      description: 'Large featured article beside compact posts',
      tags: ['blog', 'featured', 'list'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Latest stories</span>
      <h2 class="${H2} mt-4">Read, learn and ship</h2>
    </div>
    <div class="mt-10 grid gap-6 lg:grid-cols-5">
      <article class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-3">
        <div class="aspect-[16/9] overflow-hidden">${imgTag('blog-featured', { w: 1000, h: 560, cls: 'h-full w-full object-cover' })}</div>
        <div class="p-6">
          <div class="flex items-center gap-2 text-xs text-slate-500"><span class="rounded-full bg-indigo-50 px-2.5 py-0.5 font-semibold text-indigo-700">Featured</span><span>${posts[0].date}</span></div>
          <h3 class="mt-3 text-xl font-bold text-slate-900">${posts[0].title}</h3>
          <p class="mt-2 text-sm leading-6 text-slate-600">A step-by-step walkthrough of planning, composing and publishing a landing page without touching code.</p>
          <div class="mt-4 flex items-center gap-3">${avatarTag('blog-author-1', { cls: 'h-8 w-8 rounded-full object-cover' })}<span class="text-xs font-medium text-slate-600">By Maya Patel · ${posts[0].meta}</span></div>
        </div>
      </article>
      <div class="flex flex-col gap-4 lg:col-span-2">
        ${posts.slice(1, 4).map((p) => `<article class="flex gap-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div class="h-20 w-24 shrink-0 overflow-hidden rounded-xl">${imgTag(p.seed, { w: 400, h: 300, cls: 'h-full w-full object-cover' })}</div>
          <div class="min-w-0">
            <div class="text-xs font-semibold text-indigo-600">${p.cat}</div>
            <h3 class="mt-1 line-clamp-2 text-sm font-semibold leading-5 text-slate-900">${p.title}</h3>
            <div class="mt-2 text-xs text-slate-500">${p.date} · ${p.meta}</div>
          </div>
        </article>`).join('')}
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'horizontal-cards',
      label: 'Horizontal Cards',
      icon: 'List',
      description: 'Stacked horizontal article cards',
      tags: ['blog', 'horizontal', 'list'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Writing</span>
      <h2 class="${H2} mt-4">Ideas and field notes</h2>
    </div>
    <div class="mt-10 space-y-5">
      ${posts.map((p) => `<article class="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:flex-row">
        <div class="sm:w-56 sm:shrink-0">${imgTag(p.seed, { w: 600, h: 420, cls: 'h-44 w-full object-cover sm:h-full' })}</div>
        <div class="flex-1 p-6">
          <div class="flex items-center gap-2 text-xs text-slate-500"><span class="font-semibold text-indigo-600">${p.cat}</span><span>·</span><span>${p.date}</span></div>
          <h3 class="mt-2 text-lg font-semibold text-slate-900">${p.title}</h3>
          <p class="mt-2 text-sm leading-6 text-slate-600">Short, practical notes from the team — with examples you can copy into your own projects.</p>
          <div class="mt-4 text-xs font-semibold text-indigo-600">${p.meta} · Read article ${icon('arrow-right', 'h-3.5 w-3.5 inline')}</div>
        </div>
      </article>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'minimal-list',
      label: 'Minimal List',
      icon: 'Minus',
      description: 'Typographic post list with rules',
      tags: ['blog', 'minimal', 'editorial', 'list'],
      html: `<section class="bg-white py-20 sm:py-28">
  <div class="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
    <div class="flex items-end justify-between gap-6 border-b border-slate-900 pb-6">
      <h2 class="font-playfair text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Journal</h2>
      <span class="text-sm font-medium text-slate-500">${posts.length} articles</span>
    </div>
    <ul class="divide-y divide-slate-200">
      ${posts.map((p) => `<li><a href="#" class="group grid gap-2 py-6 sm:grid-cols-[7rem_1fr_auto] sm:items-baseline">
        <span class="text-xs font-medium uppercase tracking-wider text-slate-400">${p.date}</span>
        <span><span class="block text-lg font-semibold text-slate-900 transition group-hover:text-indigo-600">${p.title}</span><span class="mt-1 block text-sm text-slate-500">${p.cat} · ${p.meta}</span></span>
        <span class="hidden text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600 sm:block">${icon('arrow-right', 'h-5 w-5')}</span>
      </a></li>`).join('')}
    </ul>
  </div>
</section>`,
    },
    {
      id: 'magazine-grid',
      label: 'Magazine Grid',
      icon: 'LayoutGrid',
      description: 'Asymmetric magazine-style article grid',
      tags: ['blog', 'magazine', 'bento', 'grid'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">The magazine</span>
      <h2 class="${H2} mt-4">Stories worth your coffee break</h2>
    </div>
    <div class="mt-10 grid gap-5 md:grid-cols-3">
      <article class="relative overflow-hidden rounded-2xl md:col-span-2 md:row-span-2">
        ${imgTag('mag-main', { w: 1200, h: 900, cls: 'absolute inset-0 h-full w-full object-cover' })}
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent"></div>
        <div class="relative flex h-72 flex-col justify-end p-6 md:h-full">
          <span class="text-xs font-semibold uppercase tracking-wider text-indigo-300">${posts[0].cat}</span>
          <h3 class="mt-2 max-w-lg text-2xl font-bold text-white">${posts[0].title}</h3>
          <p class="mt-2 text-sm text-slate-200">${posts[0].date} · ${posts[0].meta}</p>
        </div>
      </article>
      ${posts.slice(1, 3).map((p) => `<article class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div class="aspect-[16/9] overflow-hidden">${imgTag(p.seed, { w: 700, h: 440, cls: 'h-full w-full object-cover' })}</div>
        <div class="p-5"><span class="text-xs font-semibold text-indigo-600">${p.cat}</span><h3 class="mt-1 text-base font-semibold leading-6 text-slate-900">${p.title}</h3><p class="mt-2 text-xs text-slate-500">${p.date} · ${p.meta}</p></div>
      </article>`).join('')}
    </div>
    <div class="mt-8 text-center"><a href="#" class="${BTN_PRIMARY}">Browse all articles</a></div>
  </div>
</section>`,
    },
  ],
}
