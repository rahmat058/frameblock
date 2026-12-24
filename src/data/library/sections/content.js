import { icon } from '@/lib/icons'
import { H2, LEAD, EYEBROW, BTN_PRIMARY, BTN_OUTLINE, CHECK, ARROW, imgTag } from '../shared.js'

export const contentDef = {
  kind: 'block',
  id: 'content',
  label: 'Content',
  category: 'sections',
  icon: 'Image',
  description: 'Image-and-text sections for stories, features and media',
  variants: [
    {
      id: 'image-left',
      label: 'Image Left',
      icon: 'Image',
      description: 'Photo on the left, copy and CTA on the right',
      tags: ['content', 'image', 'split'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid items-center gap-12 lg:grid-cols-2">
      <div class="overflow-hidden rounded-3xl shadow-lg ring-1 ring-slate-200">${imgTag('content-left', { w: 1000, h: 800, cls: 'h-80 w-full object-cover' })}</div>
      <div>
        <span class="${EYEBROW}">Modern workflow</span>
        <h2 class="${H2} mt-4">Design that feels intuitive from the first click</h2>
        <p class="${LEAD} mt-4">Everything is where you expect it. Drag a section, edit the words, publish. No hidden menus, no setup.</p>
        <ul class="mt-6 space-y-2 text-sm text-slate-600">
          <li class="flex items-center gap-2">${CHECK} Instant previews on every change</li>
          <li class="flex items-center gap-2">${CHECK} Variant switching for every section</li>
        </ul>
        <a href="#" class="${BTN_PRIMARY} mt-7">Explore the builder ${ARROW}</a>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'image-right',
      label: 'Image Right',
      icon: 'Image',
      description: 'Copy on the left, photo on the right',
      tags: ['content', 'image', 'split', 'reverse'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid items-center gap-12 lg:grid-cols-2">
      <div class="order-2 lg:order-1">
        <span class="${EYEBROW}">Productivity</span>
        <h2 class="${H2} mt-4">Ship more by removing the busywork</h2>
        <p class="${LEAD} mt-4">Skip the setup and start composing. Our canvas keeps everything close at hand so you stay in flow.</p>
        <p class="mt-4 text-slate-600">Manage projects, collaborate in real time and keep every page consistent with shared presets and components.</p>
        <a href="#" class="${BTN_OUTLINE} mt-7">See how it works</a>
      </div>
      <div class="order-1 overflow-hidden rounded-3xl shadow-lg ring-1 ring-slate-200 lg:order-2">${imgTag('content-right', { w: 1000, h: 800, cls: 'h-80 w-full object-cover' })}</div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'overlap-collage',
      label: 'Overlap Collage',
      icon: 'Layers',
      description: 'Overlapping images beside a story',
      tags: ['content', 'collage', 'images', 'creative'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid items-center gap-12 lg:grid-cols-2">
      <div class="relative h-96">
        <div class="absolute left-0 top-0 h-64 w-3/4 overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-200">${imgTag('collage-1', { w: 900, h: 650, cls: 'h-full w-full object-cover' })}</div>
        <div class="absolute bottom-0 right-0 h-56 w-2/3 overflow-hidden rounded-3xl shadow-xl ring-4 ring-white">${imgTag('collage-2', { w: 800, h: 600, cls: 'h-full w-full object-cover' })}</div>
      </div>
      <div>
        <span class="${EYEBROW}">About us</span>
        <h2 class="${H2} mt-4">A studio built around careful craft</h2>
        <p class="${LEAD} mt-4">We have been making tools for builders for over a decade. This one distils everything we learned.</p>
        <p class="mt-4 text-slate-600">Every template is hand-made, every spacing value is intentional, and every export is something we would be proud to ship ourselves.</p>
        <a href="#" class="${BTN_PRIMARY} mt-7">Our story ${ARROW}</a>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'checklist',
      label: 'Checklist',
      icon: 'ListChecks',
      description: 'Heading with two-column benefit checklist',
      tags: ['content', 'checklist', 'benefits'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Included with every plan</span>
      <h2 class="${H2} mt-4">Everything you need to publish with confidence</h2>
    </div>
    <div class="mt-10 grid gap-4 sm:grid-cols-2">
      ${[
        'Unlimited draft pages for every project',
        'Responsive sections tested across devices',
        'Clean Tailwind export with no builder script',
        'Undo history so you can experiment freely',
        'Inline text editing directly on the canvas',
        'Custom fonts and typography presets',
        'Reusable containers, rows and grids',
        'Interactive components for FAQ, tabs and modals',
      ].map((t) => `<div class="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm"><span class="text-emerald-500">${icon('circle-check', 'h-5 w-5 shrink-0')}</span><span>${t}</span></div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'about-story',
      label: 'About Story',
      icon: 'Newspaper',
      description: 'Editorial story with signature and stats',
      tags: ['content', 'about', 'story', 'editorial'],
      html: `<section class="bg-white py-20 sm:py-28">
  <div class="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
    <p class="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Our story</p>
    <h2 class="mt-5 font-playfair text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">We believe great pages should be accessible to everyone.</h2>
    <div class="mt-8 space-y-5 text-lg leading-8 text-slate-600">
      <p>What started as an internal tool for a small design studio grew into the builder we always wanted: fast, thoughtful and free of clutter.</p>
      <p>Today it powers thousands of landing pages, portfolios and product launches around the world — each one built in minutes, none of them looking generic.</p>
    </div>
    <div class="mt-10 grid grid-cols-3 gap-6 border-t border-slate-200 pt-8 text-center">
      <div><div class="text-2xl font-bold text-slate-900">2019</div><div class="text-xs uppercase tracking-wider text-slate-500">Founded</div></div>
      <div><div class="text-2xl font-bold text-slate-900">12k+</div><div class="text-xs uppercase tracking-wider text-slate-500">Makers</div></div>
      <div><div class="text-2xl font-bold text-slate-900">140</div><div class="text-xs uppercase tracking-wider text-slate-500">Countries</div></div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'video-text',
      label: 'Video + Text',
      icon: 'Play',
      description: 'Video embed beside supporting copy',
      tags: ['content', 'video', 'media', 'split'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <span class="${EYEBROW}">Watch the walkthrough</span>
        <h2 class="${H2} mt-4">See the builder in action in under two minutes</h2>
        <p class="${LEAD} mt-4">From empty canvas to live page — watch how quickly a complete landing page comes together.</p>
        <div class="mt-7 flex flex-wrap gap-3">
          <a href="#" class="${BTN_PRIMARY}">${icon('play', 'h-4 w-4')} Play demo</a>
          <a href="#" class="${BTN_OUTLINE}">Read the docs</a>
        </div>
      </div>
      <div class="overflow-hidden rounded-2xl shadow-xl ring-1 ring-slate-200">
        <div class="aspect-video">
          <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Builder demo video" class="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
      </div>
    </div>
  </div>
</section>`,
    },
  ],
}
