import { icon } from '@/lib/icons'
import { avatarTag, imgTag } from '../shared.js'

const category = 'cards'

export const cardsDef = {
  kind: 'block',
  id: 'cards',
  label: 'Card',
  category,
  icon: 'Square',
  description: 'Content cards and containers in a range of styles',
  variants: [
    {
      id: 'basic',
      label: 'Basic',
      icon: 'Square',
      description: 'Icon, title, text and link',
      tags: ['card', 'feature'],
      html: `<div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">${icon('sparkles', 'h-6 w-6')}</span>
  <h3 class="mt-4 text-lg font-semibold text-slate-900">Lightning fast</h3>
  <p class="mt-2 text-sm leading-6 text-slate-600">Assemble complete pages in minutes with ready-made blocks and instant previews.</p>
  <a href="#" class="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-500">Learn more ${icon('arrow-right', 'h-4 w-4')}</a>
</div>`,
    },
    {
      id: 'image-top',
      label: 'Image Top',
      icon: 'Image',
      description: 'Card with cover image',
      tags: ['card', 'image', 'blog'],
      html: `<article class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
  <div class="aspect-[16/9] overflow-hidden">${imgTag('card-image-top', { w: 800, h: 450, cls: 'h-full w-full object-cover' })}</div>
  <div class="p-6">
    <span class="text-xs font-semibold uppercase tracking-wider text-indigo-600">Product</span>
    <h3 class="mt-2 text-lg font-semibold text-slate-900">Design systems that scale</h3>
    <p class="mt-2 text-sm leading-6 text-slate-600">A practical guide to keeping interfaces consistent as your team grows.</p>
    <button type="button" class="mt-4 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500">Read more</button>
  </div>
</article>`,
    },
    {
      id: 'horizontal',
      label: 'Horizontal',
      icon: 'Square',
      description: 'Image beside content',
      tags: ['card', 'horizontal', 'image'],
      html: `<article class="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:flex-row">
  <div class="sm:w-44 sm:shrink-0">${imgTag('card-horizontal', { w: 480, h: 480, cls: 'h-48 w-full object-cover sm:h-full' })}</div>
  <div class="flex-1 p-6">
    <h3 class="text-lg font-semibold text-slate-900">The complete playbook</h3>
    <p class="mt-2 text-sm leading-6 text-slate-600">Everything your team needs to plan, launch and measure campaigns in one place.</p>
    <a href="#" class="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-500">Download guide ${icon('arrow-right', 'h-4 w-4')}</a>
  </div>
</article>`,
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: 'CircleUser',
      description: 'Team member card',
      tags: ['card', 'team', 'profile'],
      html: `<div class="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
  ${avatarTag('profile-card', { cls: 'mx-auto h-20 w-20 rounded-full object-cover ring-4 ring-indigo-50' })}
  <h3 class="mt-4 text-base font-semibold text-slate-900">Alex Morgan</h3>
  <p class="mt-1 text-sm text-indigo-600">Head of Design</p>
  <p class="mt-3 text-sm leading-6 text-slate-500">Crafts thoughtful interfaces and leads the design system practice.</p>
  <div class="mt-4 flex justify-center gap-2">
    <a href="#" aria-label="Website" class="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600">${icon('globe', 'h-4 w-4')}</a>
    <a href="#" aria-label="Email" class="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600">${icon('mail', 'h-4 w-4')}</a>
    <a href="#" aria-label="Share" class="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600">${icon('share-2', 'h-4 w-4')}</a>
  </div>
</div>`,
    },
    {
      id: 'testimonial-mini',
      label: 'Testimonial Mini',
      icon: 'Quote',
      description: 'Compact review card',
      tags: ['card', 'testimonial', 'review'],
      html: `<figure class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  <div class="flex text-amber-400">
    ${icon('star', 'h-5 w-5')}${icon('star', 'h-5 w-5')}${icon('star', 'h-5 w-5')}${icon('star', 'h-5 w-5')}${icon('star', 'h-5 w-5')}
  </div>
  <blockquote class="mt-3 text-sm leading-6 text-slate-700">“We shipped our marketing site in a single afternoon. The exported HTML was clean and fast.”</blockquote>
  <figcaption class="mt-4 flex items-center gap-3">
    ${avatarTag('review-card', { cls: 'h-10 w-10 rounded-full object-cover' })}
    <div>
      <div class="text-sm font-semibold text-slate-900">Priya Sharma</div>
      <div class="text-xs text-slate-500">Founder, Brightpath</div>
    </div>
  </figcaption>
</figure>`,
    },
    {
      id: 'pricing-simple',
      label: 'Pricing Simple',
      icon: 'BadgeDollarSign',
      description: 'Single plan card',
      tags: ['card', 'pricing', 'plan'],
      html: `<div class="rounded-2xl border border-indigo-200 bg-white p-6 shadow-sm">
  <div class="flex items-center justify-between">
    <h3 class="text-base font-semibold text-slate-900">Pro</h3>
    <span class="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">Popular</span>
  </div>
  <div class="mt-4 flex items-baseline gap-1"><span class="text-4xl font-bold text-slate-900">$29</span><span class="text-sm text-slate-500">/month</span></div>
  <ul class="mt-5 space-y-2 text-sm text-slate-600">
    <li class="flex items-center gap-2">${icon('check', 'h-4 w-4 text-emerald-500')}Unlimited projects</li>
    <li class="flex items-center gap-2">${icon('check', 'h-4 w-4 text-emerald-500')}Custom domains</li>
    <li class="flex items-center gap-2">${icon('check', 'h-4 w-4 text-emerald-500')}Priority support</li>
  </ul>
  <button type="button" class="mt-6 w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500">Choose Pro</button>
</div>`,
    },
    {
      id: 'blog',
      label: 'Blog',
      icon: 'Newspaper',
      description: 'Article preview card',
      tags: ['card', 'blog', 'article'],
      html: `<article class="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
  <div class="aspect-[16/10] overflow-hidden">${imgTag('card-blog', { w: 800, h: 500, cls: 'h-full w-full object-cover transition group-hover:scale-105' })}</div>
  <div class="p-6">
    <div class="flex items-center gap-2 text-xs text-slate-500"><span class="font-semibold text-indigo-600">Guides</span><span>·</span><span>6 min read</span></div>
    <h3 class="mt-2 text-lg font-semibold text-slate-900 group-hover:text-indigo-600">How to launch a landing page this week</h3>
    <p class="mt-2 text-sm leading-6 text-slate-600">A step-by-step checklist for turning a rough idea into a polished, converting page.</p>
  </div>
</article>`,
    },
    {
      id: 'product',
      label: 'Product',
      icon: 'ShoppingBag',
      description: 'Product card with price',
      tags: ['card', 'product', 'shop'],
      html: `<div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
  <div class="bg-slate-50 p-6">${imgTag('card-product', { w: 600, h: 450, cls: 'mx-auto h-48 w-full rounded-xl object-cover' })}</div>
  <div class="p-6">
    <span class="text-xs text-slate-500">Accessories</span>
    <h3 class="mt-1 text-base font-semibold text-slate-900">Wireless Charger Stand</h3>
    <div class="mt-2 flex items-baseline gap-2"><span class="text-lg font-bold text-slate-900">$39.00</span><span class="text-sm text-slate-400 line-through">$49.00</span></div>
    <button type="button" class="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500">${icon('shopping-cart', 'h-4 w-4')} Add to cart</button>
  </div>
</div>`,
    },
    {
      id: 'stats',
      label: 'Stats',
      icon: 'ChartColumn',
      description: 'Metric highlight card',
      tags: ['card', 'stats', 'metric'],
      html: `<div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  <div class="flex items-center justify-between">
    <span class="text-sm font-medium text-slate-500">Monthly revenue</span>
    <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">${icon('trending-up', 'h-4 w-4')}</span>
  </div>
  <div class="mt-3 text-3xl font-bold tracking-tight text-slate-900">$48,290</div>
  <p class="mt-1 text-xs font-medium text-emerald-600">+12.4% compared to last month</p>
</div>`,
    },
    {
      id: 'gradient',
      label: 'Gradient',
      icon: 'Sparkles',
      description: 'Accent gradient card',
      tags: ['card', 'gradient', 'feature'],
      html: `<div class="rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-6 text-white shadow-lg">
  <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">${icon('rocket', 'h-6 w-6')}</span>
  <h3 class="mt-4 text-lg font-semibold">Ship in record time</h3>
  <p class="mt-2 text-sm leading-6 text-indigo-100">Start from a library of conversion-ready sections and make them yours in minutes.</p>
  <button type="button" class="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50">Get started ${icon('arrow-right', 'h-4 w-4')}</button>
</div>`,
    },
  ],
}
