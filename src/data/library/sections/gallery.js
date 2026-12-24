import { icon } from '@/lib/icons'
import { H2, LEAD, EYEBROW, imgTag } from '../shared.js'

const galleryItems = (prefix, count, start = 0) =>
  Array.from({ length: count }, (_, i) => ({ seed: `${prefix}-${i + start}`, alt: `Gallery image ${i + 1}` }))

const tile = ({ seed, alt }, h = 'h-56') => `<a href="#" class="group relative block overflow-hidden rounded-2xl">
  ${imgTag(seed, { w: 800, h: 640, cls: `h-full w-full object-cover ${h} transition duration-300 group-hover:scale-105` })}
  <span class="absolute inset-0 bg-slate-950/0 transition group-hover:bg-slate-950/30"></span>
  <span class="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-700 opacity-0 shadow transition group-hover:opacity-100">${icon('maximize-2', 'h-4 w-4')}</span>
  <span class="sr-only">${alt}</span>
</a>`

export const galleryDef = {
  kind: 'block',
  id: 'gallery',
  label: 'Gallery',
  category: 'sections',
  icon: 'Images',
  description: 'Image galleries, portfolios and masonry layouts',
  variants: [
    {
      id: 'uniform-grid',
      label: 'Uniform Grid',
      icon: 'LayoutGrid',
      description: 'Clean three-column image grid with hover zoom',
      tags: ['gallery', 'grid', 'images', 'portfolio'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">Portfolio</span>
      <h2 class="${H2} mt-4">A selection of recent work</h2>
      <p class="${LEAD} mt-4">Campaigns, product launches and brand sites built with the canvas.</p>
    </div>
    <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      ${galleryItems('gallery-grid', 6).map((it) => tile(it)).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'featured-grid',
      label: 'Featured Grid',
      icon: 'Images',
      description: 'One large feature image with four thumbnails',
      tags: ['gallery', 'featured', 'grid'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Selected work</span>
      <h2 class="${H2} mt-4">Projects we are proud of</h2>
    </div>
    <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div class="sm:col-span-2 lg:row-span-2">${tile(galleryItems('gallery-feat', 1)[0], 'h-72 lg:h-full')}</div>
      ${galleryItems('gallery-small', 4, 1).map((it) => tile(it, 'h-44')).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'masonry',
      label: 'Masonry-Style',
      icon: 'LayoutGrid',
      description: 'Staggered column masonry layout',
      tags: ['gallery', 'masonry', 'columns'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Gallery</span>
      <h2 class="${H2} mt-4">Moments captured in the studio</h2>
    </div>
    <div class="mt-10 columns-2 gap-4 sm:columns-3 [&>*]:mb-4">
      ${[
        ['gallery-mas-1', 800, 1000], ['gallery-mas-2', 800, 620], ['gallery-mas-3', 800, 800],
        ['gallery-mas-4', 800, 600], ['gallery-mas-5', 800, 1040], ['gallery-mas-6', 800, 720],
      ].map(([seed, w, h]) => `<div class="break-inside-avoid overflow-hidden rounded-2xl">
        <a href="#" class="group block">${imgTag(seed, { w, h, cls: 'h-auto w-full object-cover transition duration-300 group-hover:scale-105' })}</a>
      </div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'category-tabs',
      label: 'Category Tabs',
      icon: 'Layers',
      description: 'Interactive filter tabs switching image grids',
      tags: ['gallery', 'tabs', 'filter', 'interactive'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div data-tabs class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">Explore</span>
      <h2 class="${H2} mt-4">Browse by category</h2>
    </div>
    <div data-tab-list class="mt-8 flex flex-wrap justify-center gap-2">
      <button type="button" data-tab-trigger aria-selected="true" class="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition aria-selected:bg-slate-900 aria-selected:text-white">All</button>
      <button type="button" data-tab-trigger aria-selected="false" class="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition aria-selected:bg-slate-900 aria-selected:text-white">Nature</button>
      <button type="button" data-tab-trigger aria-selected="false" class="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition aria-selected:bg-slate-900 aria-selected:text-white">Architecture</button>
      <button type="button" data-tab-trigger aria-selected="false" class="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition aria-selected:bg-slate-900 aria-selected:text-white">People</button>
    </div>
    <div class="mt-8">
      <div data-tab-panel class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${galleryItems('gallery-all', 6).map((it) => tile(it, 'h-52')).join('')}</div>
      <div data-tab-panel class="hidden grid gap-4 sm:grid-cols-3">${galleryItems('gallery-nature', 3).map((it) => tile(it, 'h-64')).join('')}</div>
      <div data-tab-panel class="hidden grid gap-4 sm:grid-cols-3">${galleryItems('gallery-arch', 3).map((it) => tile(it, 'h-64')).join('')}</div>
      <div data-tab-panel class="hidden grid gap-4 sm:grid-cols-3">${galleryItems('gallery-people', 3).map((it) => tile(it, 'h-64')).join('')}</div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'lightbox-grid',
      label: 'Lightbox Grid',
      icon: 'Maximize2',
      description: 'Dense image grid with expand affordance',
      tags: ['gallery', 'grid', 'hover', 'lightbox'],
      html: `<section class="bg-slate-950 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">Gallery</span>
      <h2 class="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">Look closer at the details</h2>
    </div>
    <div class="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
      ${galleryItems('gallery-light', 8).map((it) => `<a href="#" class="group relative block overflow-hidden rounded-xl">
        ${imgTag(it.seed, { w: 700, h: 700, cls: 'aspect-square w-full object-cover transition duration-300 group-hover:scale-105' })}
        <span class="absolute inset-0 flex items-center justify-center bg-slate-950/40 opacity-0 transition group-hover:opacity-100">
          <span class="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900">${icon('maximize-2', 'h-4 w-4')}</span>
        </span>
      </a>`).join('')}
    </div>
  </div>
</section>`,
    },
  ],
}
