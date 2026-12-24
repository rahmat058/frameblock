import { icon } from '@/lib/icons'
import {
  BTN_PRIMARY, BTN_SECONDARY, BTN_LIGHT, BTN_GHOST_LIGHT, BTN_OUTLINE,
  EYEBROW, H1, H2, LEAD, CHECK, ARROW, imgTag, avatarTag,
} from '../shared.js'

export const heroesDef = {
  kind: 'block',
  id: 'hero',
  label: 'Hero',
  category: 'sections',
  icon: 'Sparkles',
  description: 'High-impact opening sections with headlines, copy and calls to action',
  variants: [
    {
      id: 'centered',
      label: 'Centered',
      icon: 'Sparkles',
      description: 'Classic centered headline with dual CTAs and trust line',
      tags: ['hero', 'centered', 'landing'],
      html: `<section class="bg-white py-20 sm:py-28">
  <div class="mx-auto w-full max-w-4xl px-4 text-center sm:px-6 lg:px-8">
    <span class="${EYEBROW}">${icon('sparkles', 'h-3.5 w-3.5')} Now in public beta</span>
    <h1 class="mt-5 text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">Build your next landing page in minutes</h1>
    <p class="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">Drag, drop and edit conversion-ready sections — then export clean, responsive HTML you can host anywhere.</p>
    <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
      <a href="#" class="${BTN_PRIMARY}">Start building free ${ARROW}</a>
      <a href="#" class="${BTN_SECONDARY}">${icon('play', 'h-4 w-4')} Watch demo</a>
    </div>
    <div class="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-400">
      <span>Trusted by 12,000+ teams</span><span>·</span><span>No credit card required</span><span>·</span><span>Cancel anytime</span>
    </div>
  </div>
</section>`,
    },
    {
      id: 'gradient',
      label: 'Gradient',
      icon: 'Palette',
      description: 'Vibrant gradient backdrop with light buttons',
      tags: ['hero', 'gradient', 'colorful'],
      html: `<section class="bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 py-20 sm:py-28">
  <div class="mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
    <span class="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">${icon('rocket', 'h-3.5 w-3.5')} Launch week</span>
    <h1 class="mt-6 text-5xl font-extrabold tracking-tight text-white sm:text-6xl">Turn ideas into polished pages today</h1>
    <p class="mx-auto mt-5 max-w-2xl text-lg leading-8 text-indigo-100">A complete visual builder with 100+ sections, live previews and one-click HTML export. No code required.</p>
    <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
      <a href="#" class="${BTN_LIGHT}">Get started free ${ARROW}</a>
      <a href="#" class="${BTN_GHOST_LIGHT}">Browse templates</a>
    </div>
    <p class="mt-6 text-sm text-indigo-200">Free 14-day trial · No credit card required</p>
  </div>
</section>`,
    },
    {
      id: 'split-image',
      label: 'Split Image',
      icon: 'Image',
      description: 'Copy on the left, product image on the right',
      tags: ['hero', 'split', 'image'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <span class="${EYEBROW}">${icon('layers', 'h-3.5 w-3.5')} Page builder</span>
        <h1 class="mt-4 ${H1}">Design, publish and iterate — faster than ever</h1>
        <p class="${LEAD} mt-5 max-w-xl">Start from a library of conversion-tested sections and make every detail yours. Preview instantly and export clean HTML.</p>
        <div class="mt-7 flex flex-wrap gap-3">
          <a href="#" class="${BTN_PRIMARY}">Start free trial ${ARROW}</a>
          <a href="#" class="${BTN_OUTLINE}">See pricing</a>
        </div>
        <ul class="mt-8 space-y-2 text-sm text-slate-600">
          <li class="flex items-center gap-2">${CHECK} Unlimited draft pages</li>
          <li class="flex items-center gap-2">${CHECK} Custom fonts and colors</li>
          <li class="flex items-center gap-2">${CHECK} Export production-ready HTML</li>
        </ul>
      </div>
      <div class="relative">
        <div class="overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-200">${imgTag('hero-split', { w: 1000, h: 900, cls: 'h-[420px] w-full object-cover' })}</div>
        <div class="absolute -bottom-5 -left-5 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-lg sm:block">
          <div class="flex items-center gap-3">
            <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">${icon('trending-up', 'h-5 w-5')}</span>
            <div><div class="text-xs text-slate-500">Conversion rate</div><div class="text-lg font-bold text-slate-900">+32%</div></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'with-stats',
      label: 'With Stats',
      icon: 'ChartColumn',
      description: 'Dark hero with headline and key metrics',
      tags: ['hero', 'stats', 'dark'],
      html: `<section class="bg-slate-950 py-20 sm:py-28">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-3xl text-center">
      <span class="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">${icon('zap', 'h-3.5 w-3.5')} Trusted at scale</span>
      <h1 class="mt-5 text-5xl font-extrabold tracking-tight text-white sm:text-6xl">The platform teams reach for first</h1>
      <p class="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-400">Publish landing pages, product launches and campaign hubs from one visual workspace.</p>
      <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a href="#" class="${BTN_PRIMARY}">Try it free ${ARROW}</a>
        <a href="#" class="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10">Talk to sales</a>
      </div>
    </div>
    <div class="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-10 text-center lg:grid-cols-4">
      <div><div class="text-3xl font-bold text-white">12k+</div><div class="mt-1 text-sm text-slate-400">Active teams</div></div>
      <div><div class="text-3xl font-bold text-white">99.9%</div><div class="mt-1 text-sm text-slate-400">Uptime</div></div>
      <div><div class="text-3xl font-bold text-white">150+</div><div class="mt-1 text-sm text-slate-400">Ready sections</div></div>
      <div><div class="text-3xl font-bold text-white">4.9/5</div><div class="mt-1 text-sm text-slate-400">Average rating</div></div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'app-screenshot',
      label: 'App Screenshot',
      icon: 'Monitor',
      description: 'Centered copy above a framed product screenshot',
      tags: ['hero', 'screenshot', 'product'],
      html: `<section class="bg-slate-50 py-20 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 text-center sm:px-6 lg:px-8">
    <span class="${EYEBROW}">${icon('monitor', 'h-3.5 w-3.5')} See it in action</span>
    <h1 class="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">Your whole workflow in one beautiful workspace</h1>
    <p class="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">Everything from strategy to publishing, without switching tabs or losing momentum.</p>
    <div class="mt-8 flex flex-wrap justify-center gap-3">
      <a href="#" class="${BTN_PRIMARY}">Get started free ${ARROW}</a>
      <a href="#" class="${BTN_SECONDARY}">Book a demo</a>
    </div>
    <div class="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
      <div class="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-4 py-3">
        <span class="h-2.5 w-2.5 rounded-full bg-rose-400"></span>
        <span class="h-2.5 w-2.5 rounded-full bg-amber-400"></span>
        <span class="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
        <span class="ml-3 h-5 flex-1 rounded-md bg-white ring-1 ring-slate-200"></span>
      </div>
      ${imgTag('hero-app-screenshot', { w: 1400, h: 850, cls: 'h-[360px] w-full object-cover sm:h-[440px]' })}
    </div>
  </div>
</section>`,
    },
    {
      id: 'badge-cta',
      label: 'Badge + CTA',
      icon: 'Badge',
      description: 'Announcement pill, bold headline and social proof',
      tags: ['hero', 'badge', 'social-proof'],
      html: `<section class="bg-white py-20 sm:py-28">
  <div class="mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
    <a href="#" class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600">
      <span class="rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">New</span>
      Version 2.0 is live with 100+ sections ${icon('arrow-right', 'h-3.5 w-3.5')}
    </a>
    <h1 class="mx-auto mt-6 max-w-3xl text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">The fastest way to launch a landing page</h1>
    <p class="mx-auto mt-5 max-w-xl text-lg leading-8 text-slate-600">Compose pages from polished sections, edit copy inline and export in one click.</p>
    <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
      <a href="#" class="${BTN_PRIMARY}">Create your free account ${ARROW}</a>
      <a href="#" class="${BTN_SECONDARY}">Watch the 2-min tour</a>
    </div>
    <div class="mt-10 flex flex-wrap items-center justify-center gap-4">
      <div class="flex -space-x-2">
        ${avatarTag('hero-badge-1', { cls: 'h-9 w-9 rounded-full object-cover ring-2 ring-white' })}
        ${avatarTag('hero-badge-2', { cls: 'h-9 w-9 rounded-full object-cover ring-2 ring-white' })}
        ${avatarTag('hero-badge-3', { cls: 'h-9 w-9 rounded-full object-cover ring-2 ring-white' })}
        ${avatarTag('hero-badge-4', { cls: 'h-9 w-9 rounded-full object-cover ring-2 ring-white' })}
      </div>
      <div class="text-left">
        <div class="flex text-amber-400">${icon('star', 'h-4 w-4')}${icon('star', 'h-4 w-4')}${icon('star', 'h-4 w-4')}${icon('star', 'h-4 w-4')}${icon('star', 'h-4 w-4')}</div>
        <div class="text-xs font-medium text-slate-500">Loved by 4,800+ makers</div>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'minimal',
      label: 'Minimal',
      icon: 'Minus',
      description: 'Editorial left-aligned typography',
      tags: ['hero', 'minimal', 'editorial'],
      html: `<section class="bg-white py-24 sm:py-32">
  <div class="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-3xl">
      <p class="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Simple by design</p>
      <h1 class="mt-6 text-5xl font-bold tracking-tight text-slate-900 sm:text-7xl">Pages that feel hand-crafted, built in minutes.</h1>
      <p class="mt-6 max-w-xl text-xl leading-8 text-slate-500">A quiet, focused builder for teams who care about every pixel — and every word.</p>
      <div class="mt-9 flex items-center gap-6">
        <a href="#" class="inline-flex items-center gap-2 text-base font-semibold text-slate-900 underline decoration-indigo-500 decoration-2 underline-offset-8 transition hover:text-indigo-600">Start your first page ${ARROW}</a>
        <a href="#" class="text-base font-medium text-slate-500 transition hover:text-slate-900">See examples</a>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'dark',
      label: 'Dark',
      icon: 'Moon',
      description: 'Dark hero with ambient gradient glow',
      tags: ['hero', 'dark', 'glow'],
      html: `<section class="relative overflow-hidden bg-slate-950 py-24 sm:py-32">
  <div class="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-600/30 blur-3xl"></div>
  <div class="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-fuchsia-600/20 blur-3xl"></div>
  <div class="relative mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
    <div class="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">${icon('sparkles', 'h-3.5 w-3.5')} Built for modern teams</span>
        <h1 class="mt-5 text-5xl font-extrabold tracking-tight text-white sm:text-6xl">Ship your next idea at light speed</h1>
        <p class="mt-5 max-w-xl text-lg leading-8 text-slate-400">A dark, focused canvas for designing and publishing landing pages without the busywork.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#" class="${BTN_PRIMARY}">Start free ${ARROW}</a>
          <a href="#" class="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10">Explore features</a>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div class="rounded-2xl border border-white/10 bg-white/5 p-5"><span class="text-indigo-400">${icon('zap', 'h-5 w-5')}</span><div class="mt-3 text-2xl font-bold text-white">10x</div><div class="text-sm text-slate-400">Faster publishing</div></div>
        <div class="rounded-2xl border border-white/10 bg-white/5 p-5"><span class="text-emerald-400">${icon('shield-check', 'h-5 w-5')}</span><div class="mt-3 text-2xl font-bold text-white">100%</div><div class="text-sm text-slate-400">Responsive output</div></div>
        <div class="rounded-2xl border border-white/10 bg-white/5 p-5"><span class="text-amber-400">${icon('layers', 'h-5 w-5')}</span><div class="mt-3 text-2xl font-bold text-white">150+</div><div class="text-sm text-slate-400">Section demos</div></div>
        <div class="rounded-2xl border border-white/10 bg-white/5 p-5"><span class="text-fuchsia-400">${icon('globe', 'h-5 w-5')}</span><div class="mt-3 text-2xl font-bold text-white">Global</div><div class="text-sm text-slate-400">Ready to host anywhere</div></div>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'background-image',
      label: 'Background Image',
      icon: 'Image',
      description: 'Full-bleed photo hero with dark overlay',
      tags: ['hero', 'image', 'overlay', 'fullwidth'],
      html: `<section class="relative isolate overflow-hidden py-24 sm:py-36">
  ${imgTag('hero-bg-image', { w: 1600, h: 900, cls: 'absolute inset-0 -z-10 h-full w-full object-cover' })}
  <div class="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/85 via-slate-950/60 to-slate-950/20"></div>
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">${icon('award', 'h-3.5 w-3.5')} Award-winning builder</span>
      <h1 class="mt-5 text-5xl font-extrabold tracking-tight text-white sm:text-6xl">Stories worth telling deserve a beautiful home</h1>
      <p class="mt-5 text-lg leading-8 text-slate-200">Launch campaigns, portfolios and product pages over stunning imagery — no designer required.</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="#" class="${BTN_LIGHT}">Build your page ${ARROW}</a>
        <a href="#" class="${BTN_GHOST_LIGHT}">See the gallery</a>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'signup-form',
      label: 'Signup Form',
      icon: 'Send',
      description: 'Centered headline with inline signup form',
      tags: ['hero', 'form', 'signup', 'email'],
      html: `<section class="bg-slate-50 py-20 sm:py-28">
  <div class="mx-auto w-full max-w-3xl px-4 text-center sm:px-6 lg:px-8">
    <span class="${EYEBROW}">${icon('send', 'h-3.5 w-3.5')} Early access</span>
    <h1 class="mt-5 text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">Join the waitlist for early access</h1>
    <p class="mx-auto mt-5 max-w-xl text-lg leading-8 text-slate-600">Be first to try new sections, fonts and smart layout tools. Invites go out every Friday.</p>
    <form class="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row">
      <input type="email" placeholder="you@company.com" class="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200">
      <button type="submit" class="${BTN_PRIMARY} shrink-0 py-3">Request invite</button>
    </form>
    <ul class="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-600">
      <li class="flex items-center gap-2">${CHECK} Free forever plan</li>
      <li class="flex items-center gap-2">${CHECK} No spam, ever</li>
      <li class="flex items-center gap-2">${CHECK} Unsubscribe anytime</li>
    </ul>
  </div>
</section>`,
    },
  ],
}
