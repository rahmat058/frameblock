import { icon } from '@/lib/icons'
import { H2, LEAD, EYEBROW, BTN_PRIMARY } from '../shared.js'

export const animationsDef = {
  kind: 'block',
  id: 'animations',
  label: 'Animation',
  category: 'sections',
  icon: 'Sparkles',
  description: 'Motion-rich sections, animated SVG icons and micro-interaction demos',
  variants: [
    {
      id: 'animated-icons',
      label: 'Animated Icons',
      icon: 'Zap',
      description: 'Feature cards with looping animated SVG icons',
      tags: ['animation', 'motion', 'icons', 'svg', 'features', 'hover'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">Motion</span>
      <h2 class="${H2} mt-4">Icons that come alive</h2>
      <p class="${LEAD} mt-4">Subtle looping animations and hover feedback turn static feature grids into something people notice — with no JavaScript required.</p>
    </div>
    <div class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div class="group rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-lg">
        <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition-transform duration-300 group-hover:scale-110">
          <span class="flex animate-spin" style="animation-duration: 8s">${icon('settings', 'h-7 w-7')}</span>
        </span>
        <h3 class="mt-5 text-base font-semibold text-slate-900 transition-colors group-hover:text-indigo-600">Auto-tuned settings</h3>
        <p class="mt-2 text-sm leading-6 text-slate-600">A slow continuous spin signals that everything is running smoothly in the background.</p>
        <span class="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600">Hover me ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover:translate-x-1')}</span>
      </div>
      <div class="group rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-lg">
        <span class="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-500 transition-transform duration-300 group-hover:scale-110">
          <span class="absolute right-2 top-2 flex h-2.5 w-2.5">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75"></span>
            <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500"></span>
          </span>
          <span class="flex animate-pulse">${icon('bell', 'h-7 w-7')}</span>
        </span>
        <h3 class="mt-5 text-base font-semibold text-slate-900 transition-colors group-hover:text-rose-600">Live notifications</h3>
        <p class="mt-2 text-sm leading-6 text-slate-600">Pulsing icons and ping rings draw attention to unread activity without being loud.</p>
        <span class="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-rose-600">Hover me ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover:translate-x-1')}</span>
      </div>
      <div class="group rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-lg">
        <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-transform duration-300 group-hover:scale-110">
          <span class="flex animate-bounce" style="animation-duration: 2.4s">${icon('rocket', 'h-7 w-7')}</span>
        </span>
        <h3 class="mt-5 text-base font-semibold text-slate-900 transition-colors group-hover:text-emerald-600">Ship faster</h3>
        <p class="mt-2 text-sm leading-6 text-slate-600">A gentle bounce adds energy to launch and release callouts across your page.</p>
        <span class="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-600">Hover me ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover:translate-x-1')}</span>
      </div>
      <div class="group rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-lg">
        <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-500 transition-transform duration-300 group-hover:scale-110">
          <span class="flex animate-pulse" style="animation-duration: 1.6s">${icon('heart', 'h-7 w-7')}</span>
        </span>
        <h3 class="mt-5 text-base font-semibold text-slate-900 transition-colors group-hover:text-amber-600">Loved by teams</h3>
        <p class="mt-2 text-sm leading-6 text-slate-600">A quick heartbeat pulse makes social proof and testimonial highlights feel warm.</p>
        <span class="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amber-600">Hover me ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover:translate-x-1')}</span>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'micro-interactions',
      label: 'Micro Interactions',
      icon: 'MousePointerClick',
      description: 'Buttons, toggles and icon swaps with hover feedback',
      tags: ['animation', 'motion', 'micro-interaction', 'buttons', 'toggle', 'hover', 'svg', 'icons'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Micro interactions</span>
      <h2 class="${H2} mt-4">Small details that feel responsive</h2>
      <p class="${LEAD} mt-4">Hover, focus and toggle states built with pure CSS transitions and animated SVG icons. Every demo works in the preview and the exported HTML.</p>
    </div>
    <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <div class="flex flex-col items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-indigo-200 hover:shadow-md">
        <button type="button" class="group/btn inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-indigo-500 hover:shadow-md active:scale-95">
          Explore features ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1')}
        </button>
        <div>
          <h3 class="text-sm font-semibold text-slate-900">Sliding arrow button</h3>
          <p class="mt-1 text-xs leading-5 text-slate-500">The SVG arrow eases to the right on hover and the button presses in on click.</p>
        </div>
      </div>
      <div class="flex flex-col items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-indigo-200 hover:shadow-md">
        <button type="button" aria-label="Open settings" class="group/rot flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 active:scale-95">
          ${icon('settings', 'h-5 w-5 transition-transform duration-500 group-hover/rot:rotate-90')}
        </button>
        <div>
          <h3 class="text-sm font-semibold text-slate-900">Rotating icon button</h3>
          <p class="mt-1 text-xs leading-5 text-slate-500">A quarter-turn rotation gives icon-only actions a satisfying tactile feel.</p>
        </div>
      </div>
      <div class="flex flex-col items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-rose-200 hover:shadow-md">
        <button type="button" class="group/like inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition-all duration-300 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 active:scale-95">
          ${icon('heart', 'h-4 w-4 transition-all duration-300 group-hover/like:scale-125 group-hover/like:fill-rose-500')}
          <span>2.4k likes</span>
        </button>
        <div>
          <h3 class="text-sm font-semibold text-slate-900">Like button</h3>
          <p class="mt-1 text-xs leading-5 text-slate-500">The heart scales up and fills with color as you hover over the pill.</p>
        </div>
      </div>
      <div class="flex flex-col items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-emerald-200 hover:shadow-md">
        <button type="button" class="group/copy inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 active:scale-95">
          <span class="relative flex h-4 w-4">
            ${icon('copy', 'absolute inset-0 h-4 w-4 transition-all duration-200 group-hover/copy:scale-50 group-hover/copy:opacity-0')}
            ${icon('check', 'absolute inset-0 h-4 w-4 scale-50 text-emerald-600 opacity-0 transition-all duration-200 group-hover/copy:scale-100 group-hover/copy:opacity-100')}
          </span>
          Copy link
        </button>
        <div>
          <h3 class="text-sm font-semibold text-slate-900">Copy confirmation</h3>
          <p class="mt-1 text-xs leading-5 text-slate-500">Two SVGs cross-fade on hover to preview the copied state instantly.</p>
        </div>
      </div>
      <div class="flex flex-col items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-indigo-200 hover:shadow-md">
        <label class="group/toggle inline-flex cursor-pointer items-center gap-3">
          <input type="checkbox" class="peer sr-only" checked>
          <span class="relative h-6 w-11 rounded-full bg-slate-300 transition-colors duration-300 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform after:duration-300 peer-checked:bg-indigo-600 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-300"></span>
          <span class="text-sm font-medium text-slate-700 transition-colors group-hover/toggle:text-indigo-600">Enable alerts</span>
        </label>
        <div>
          <h3 class="text-sm font-semibold text-slate-900">Animated toggle switch</h3>
          <p class="mt-1 text-xs leading-5 text-slate-500">A real checkbox with a sliding knob — no JavaScript, fully keyboard accessible.</p>
        </div>
      </div>
      <div class="flex flex-col items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-indigo-200 hover:shadow-md">
        <button type="button" class="group/refresh inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95">
          ${icon('refresh-ccw', 'h-4 w-4 transition-transform duration-500 group-hover/refresh:-rotate-180')}
          Refresh data
        </button>
        <div>
          <h3 class="text-sm font-semibold text-slate-900">Refresh action</h3>
          <p class="mt-1 text-xs leading-5 text-slate-500">The rotate icon turns a half-circle on hover, hinting at a re-fetch.</p>
        </div>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'loading-states',
      label: 'Loading States',
      icon: 'RefreshCcw',
      description: 'Spinners, bouncing dots and skeletons with SVG icons',
      tags: ['animation', 'motion', 'loading', 'spinner', 'skeleton', 'svg', 'icons', 'status'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Loading states</span>
      <h2 class="${H2} mt-4">Motion that explains what is happening</h2>
      <p class="${LEAD} mt-4">Spinners, bouncing dots, ping indicators and skeletons keep people oriented while content loads.</p>
    </div>
    <div class="mt-12 grid gap-5 sm:grid-cols-2">
      <div class="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <span class="flex animate-spin">${icon('loader-circle', 'h-6 w-6')}</span>
        </span>
        <div>
          <h3 class="text-sm font-semibold text-slate-900">Syncing workspace</h3>
          <p class="mt-0.5 text-xs text-slate-500">An SVG loader spinning at a steady one-second loop.</p>
        </div>
      </div>
      <div class="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100">
          <span class="flex items-center gap-1">
            <span class="inline-block h-2 w-2 animate-bounce rounded-full bg-indigo-600"></span>
            <span class="inline-block h-2 w-2 animate-bounce rounded-full bg-indigo-500" style="animation-delay: 150ms"></span>
            <span class="inline-block h-2 w-2 animate-bounce rounded-full bg-indigo-400" style="animation-delay: 300ms"></span>
          </span>
        </span>
        <div>
          <h3 class="text-sm font-semibold text-slate-900">Fetching results</h3>
          <p class="mt-0.5 text-xs text-slate-500">Three bouncing dots staggered with animation delays.</p>
        </div>
      </div>
      <div class="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <span class="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <span class="absolute right-1.5 top-1.5 flex h-2.5 w-2.5">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
          </span>
          ${icon('activity', 'h-5 w-5')}
        </span>
        <div>
          <h3 class="text-sm font-semibold text-slate-900">Status is live</h3>
          <p class="mt-0.5 text-xs text-slate-500">A ping ring marks live updates without needing a spinner.</p>
        </div>
      </div>
      <div class="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <button type="button" disabled class="inline-flex shrink-0 items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white opacity-80">
          <span class="flex animate-spin">${icon('loader-circle', 'h-4 w-4')}</span>
          Publishing
        </button>
        <div>
          <h3 class="text-sm font-semibold text-slate-900">Busy button</h3>
          <p class="mt-0.5 text-xs text-slate-500">Disabled state with a spinning SVG inside the action.</p>
        </div>
      </div>
      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2">
        <h3 class="text-sm font-semibold text-slate-900">Skeleton placeholder</h3>
        <div class="mt-4 flex animate-pulse items-center gap-4">
          <div class="h-11 w-11 shrink-0 rounded-full bg-slate-200"></div>
          <div class="flex-1 space-y-2.5">
            <div class="h-3 w-1/3 rounded bg-slate-200"></div>
            <div class="h-3 w-2/3 rounded bg-slate-100"></div>
          </div>
          <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-300">${icon('image', 'h-4 w-4')}</div>
        </div>
        <p class="mt-4 text-xs text-slate-500">Fading placeholders hold the layout steady while real content loads.</p>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'hover-cards',
      label: 'Hover Cards',
      icon: 'Layers',
      description: 'Icon cards with lift, rotate and glow on hover',
      tags: ['animation', 'motion', 'hover', 'cards', 'icons', 'svg'],
      html: `<section class="bg-slate-950 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">${icon('sparkles', 'h-3.5 w-3.5')} Hover feedback</span>
      <h2 class="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">Cards that respond to your cursor</h2>
      <p class="mt-4 text-lg leading-8 text-slate-300">Lift, scale and icon rotation give each tile a clear, confident hover state.</p>
    </div>
    <div class="mt-12 grid gap-5 md:grid-cols-3">
      <div class="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-400/40 hover:bg-white/10 hover:shadow-2xl hover:shadow-indigo-950/50">
        <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">${icon('wand-sparkles', 'h-6 w-6')}</span>
        <h3 class="mt-5 text-lg font-semibold text-white transition-colors group-hover:text-indigo-300">Magical automation</h3>
        <p class="mt-2 text-sm leading-6 text-slate-400">Set up once and let the motion cues guide attention to what changed.</p>
        <span class="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-indigo-300">Hover the card ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover:translate-x-1')}</span>
      </div>
      <div class="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-400/40 hover:bg-white/10 hover:shadow-2xl hover:shadow-emerald-950/50">
        <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">${icon('mouse-pointer-click', 'h-6 w-6')}</span>
        <h3 class="mt-5 text-lg font-semibold text-white transition-colors group-hover:text-emerald-300">Click confidence</h3>
        <p class="mt-2 text-sm leading-6 text-slate-400">Buttons and links answer every press with a subtle scale and shadow shift.</p>
        <span class="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-emerald-300">Hover the card ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover:translate-x-1')}</span>
      </div>
      <div class="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-amber-400/40 hover:bg-white/10 hover:shadow-2xl hover:shadow-amber-950/50">
        <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300 transition-transform duration-500 group-hover:rotate-180 group-hover:scale-110">${icon('orbit', 'h-6 w-6')}</span>
        <h3 class="mt-5 text-lg font-semibold text-white transition-colors group-hover:text-amber-300">Always in motion</h3>
        <p class="mt-2 text-sm leading-6 text-slate-400">Slow spins and orbiting icons keep product tours and feature pages dynamic.</p>
        <span class="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-amber-300">Hover the card ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover:translate-x-1')}</span>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'motion-hero',
      label: 'Motion Hero',
      icon: 'Sparkles',
      description: 'Hero with animated SVG icon tiles and slide-in CTA',
      tags: ['animation', 'motion', 'hero', 'icons', 'svg', 'hover'],
      html: `<section class="relative overflow-hidden bg-slate-950 py-20 text-white sm:py-28">
  <div class="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-indigo-600/25 blur-3xl"></div>
  <div class="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl"></div>
  <div class="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
    <div>
      <span class="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">
        <span class="relative flex h-2 w-2">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
          <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
        </span>
        Motion kit
      </span>
      <h1 class="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">Small motions that make interfaces feel alive</h1>
      <p class="mt-5 max-w-lg text-lg leading-8 text-slate-300">Animated SVG icons, hover feedback and loading states that stay lightweight and export as plain HTML.</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="#" class="${BTN_PRIMARY} group">Explore motion ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover:translate-x-1')}</a>
        <a href="#" class="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10">${icon('play', 'h-4 w-4')} Watch demo</a>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-4 sm:grid-cols-3">
      <div class="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/40 hover:bg-white/10">
        <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300 transition-transform duration-300 group-hover:scale-110">
          <span class="flex animate-spin" style="animation-duration: 8s">${icon('settings', 'h-6 w-6')}</span>
        </span>
        <span class="text-xs font-medium text-slate-300">Slow spin</span>
      </div>
      <div class="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-rose-400/40 hover:bg-white/10">
        <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/15 text-rose-300 transition-transform duration-300 group-hover:scale-110">
          <span class="flex animate-pulse">${icon('bell', 'h-6 w-6')}</span>
        </span>
        <span class="text-xs font-medium text-slate-300">Pulse</span>
      </div>
      <div class="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:bg-white/10">
        <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300 transition-transform duration-300 group-hover:scale-110">
          <span class="flex animate-bounce" style="animation-duration: 2.4s">${icon('rocket', 'h-6 w-6')}</span>
        </span>
        <span class="text-xs font-medium text-slate-300">Bounce</span>
      </div>
      <div class="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:bg-white/10">
        <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300 transition-transform duration-300 group-hover:scale-110">
          <span class="flex animate-pulse" style="animation-duration: 1.6s">${icon('heart', 'h-6 w-6')}</span>
        </span>
        <span class="text-xs font-medium text-slate-300">Heartbeat</span>
      </div>
      <div class="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-white/10">
        <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300 transition-transform duration-300 group-hover:scale-110">
          <span class="flex animate-pulse" style="animation-duration: 2.4s">${icon('sparkles', 'h-6 w-6')}</span>
        </span>
        <span class="text-xs font-medium text-slate-300">Twinkle</span>
      </div>
      <div class="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/10">
        <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300 transition-transform duration-300 group-hover:scale-110">
          <span class="flex animate-spin" style="animation-duration: 6s">${icon('orbit', 'h-6 w-6')}</span>
        </span>
        <span class="text-xs font-medium text-slate-300">Orbit</span>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'stagger-reveal',
      label: 'Stagger Reveal',
      icon: 'Layers',
      description: 'Elements fade and slide in with staggered delays',
      tags: ['animation', 'motion', 'reveal', 'fade', 'entrance', 'stagger', 'hero'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <span class="fb-anim-fade-up inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700">${icon('sparkles', 'h-3.5 w-3.5')} Staggered reveal</span>
        <h2 class="fb-anim-fade-up fb-delay-1 mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Entrance motion, one beat at a time</h2>
        <p class="fb-anim-fade-up fb-delay-2 mt-4 text-lg leading-8 text-slate-600">Each element fades up with a short delay so the eye follows the content in the order you want it read.</p>
        <div class="fb-anim-fade-up fb-delay-3 mt-7 flex flex-wrap gap-3">
          <a href="#" class="${BTN_PRIMARY}">Start building ${icon('arrow-right', 'h-4 w-4')}</a>
          <a href="#" class="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50">See examples</a>
        </div>
      </div>
      <div class="space-y-4">
        <div class="fb-anim-slide-right fb-delay-2 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">${icon('zap', 'h-5 w-5')}</span>
          <div>
            <h3 class="text-sm font-semibold text-slate-900">Instant first paint</h3>
            <p class="mt-0.5 text-xs leading-5 text-slate-500">No JavaScript observers — pure CSS keyframes with delays.</p>
          </div>
        </div>
        <div class="fb-anim-slide-right fb-delay-4 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">${icon('shield-check', 'h-5 w-5')}</span>
          <div>
            <h3 class="text-sm font-semibold text-slate-900">Respects reduced motion</h3>
            <p class="mt-0.5 text-xs leading-5 text-slate-500">Animations switch off automatically for people who prefer less motion.</p>
          </div>
        </div>
        <div class="fb-anim-slide-right fb-delay-6 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">${icon('globe', 'h-5 w-5')}</span>
          <div>
            <h3 class="text-sm font-semibold text-slate-900">Exports as plain HTML</h3>
            <p class="mt-0.5 text-xs leading-5 text-slate-500">The same keyframes ship in the downloaded standalone file.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'marquee',
      label: 'Logo Marquee',
      icon: 'RefreshCcw',
      description: 'Infinite scrolling icon ticker that pauses on hover',
      tags: ['animation', 'motion', 'marquee', 'ticker', 'logos', 'icons', 'svg', 'scroll'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">Marquee</span>
      <h2 class="${H2} mt-4">A continuous loop that never jumps</h2>
      <p class="${LEAD} mt-4">Two identical groups translate by fifty percent for a seamless infinite scroll. Hover to pause the ticker.</p>
    </div>
  </div>
  <div class="relative mt-12 overflow-hidden py-2">
    <div class="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-slate-50 to-transparent"></div>
    <div class="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-slate-50 to-transparent"></div>
    <div class="flex w-max fb-anim-marquee fb-pause-hover">
      <div class="flex shrink-0 items-center gap-4 pr-4">
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('zap', 'h-4 w-4 text-indigo-500')} Instant preview</span>
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('palette', 'h-4 w-4 text-indigo-500')} 24 fonts</span>
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('layers', 'h-4 w-4 text-indigo-500')} Composable blocks</span>
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('code', 'h-4 w-4 text-indigo-500')} Clean export</span>
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('image', 'h-4 w-4 text-indigo-500')} Media ready</span>
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('shield-check', 'h-4 w-4 text-indigo-500')} Accessible markup</span>
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('sparkles', 'h-4 w-4 text-indigo-500')} Motion presets</span>
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('rocket', 'h-4 w-4 text-indigo-500')} Fast export</span>
      </div>
      <div class="flex shrink-0 items-center gap-4 pr-4" aria-hidden="true">
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('zap', 'h-4 w-4 text-indigo-500')} Instant preview</span>
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('palette', 'h-4 w-4 text-indigo-500')} 24 fonts</span>
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('layers', 'h-4 w-4 text-indigo-500')} Composable blocks</span>
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('code', 'h-4 w-4 text-indigo-500')} Clean export</span>
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('image', 'h-4 w-4 text-indigo-500')} Media ready</span>
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('shield-check', 'h-4 w-4 text-indigo-500')} Accessible markup</span>
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('sparkles', 'h-4 w-4 text-indigo-500')} Motion presets</span>
        <span class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">${icon('rocket', 'h-4 w-4 text-indigo-500')} Fast export</span>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'orbit-icons',
      label: 'Orbit Icons',
      icon: 'Orbit',
      description: 'Satellite SVG icons orbiting a glowing center badge',
      tags: ['animation', 'motion', 'orbit', 'spin', 'icons', 'svg', 'loop'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
    <div>
      <span class="${EYEBROW}">Orbit</span>
      <h2 class="${H2} mt-4">Icons that orbit around your core idea</h2>
      <p class="${LEAD} mt-4">A rotating ring positions satellite icons around a glowing center badge. Counter-rotation keeps every icon upright while it circles.</p>
      <ul class="mt-6 space-y-3 text-sm text-slate-600">
        <li class="flex items-center gap-2">${icon('circle-check', 'h-5 w-5 shrink-0 text-emerald-500')} Rotating ring with counter-rotated tiles</li>
        <li class="flex items-center gap-2">${icon('circle-check', 'h-5 w-5 shrink-0 text-emerald-500')} Pulsing glow on the center badge</li>
        <li class="flex items-center gap-2">${icon('circle-check', 'h-5 w-5 shrink-0 text-emerald-500')} Works entirely with CSS keyframes</li>
      </ul>
    </div>
    <div class="relative mx-auto flex h-80 w-80 items-center justify-center">
      <div class="absolute inset-0 rounded-full border border-dashed border-indigo-200"></div>
      <div class="absolute inset-10 rounded-full border border-slate-100"></div>
      <div class="fb-anim-orbit absolute inset-0">
        <span class="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <span class="fb-anim-orbit-reverse flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white text-indigo-600 shadow-lg">${icon('zap', 'h-6 w-6')}</span>
        </span>
        <span class="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
          <span class="fb-anim-orbit-reverse flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white text-emerald-600 shadow-lg">${icon('rocket', 'h-6 w-6')}</span>
        </span>
        <span class="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span class="fb-anim-orbit-reverse flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white text-rose-500 shadow-lg">${icon('heart', 'h-6 w-6')}</span>
        </span>
        <span class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2">
          <span class="fb-anim-orbit-reverse flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white text-amber-600 shadow-lg">${icon('sparkles', 'h-6 w-6')}</span>
        </span>
      </div>
      <div class="fb-anim-glow relative flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-600 text-white shadow-xl">
        ${icon('orbit', 'h-8 w-8')}
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'typewriter',
      label: 'Typewriter',
      icon: 'Terminal',
      description: 'Terminal card with a typing line and staggered output',
      tags: ['animation', 'motion', 'typing', 'typewriter', 'terminal', 'code', 'reveal'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <span class="${EYEBROW}">Typewriter</span>
        <h2 class="${H2} mt-4">Build output that types itself</h2>
        <p class="${LEAD} mt-4">A clipped typing reveal, blinking caret and staggered status lines make a build or deploy flow feel alive.</p>
        <div class="mt-6 flex items-center gap-2 text-sm text-slate-600">
          ${icon('clock', 'h-4 w-4 text-indigo-500')} Loops once on load, then stays readable
        </div>
      </div>
      <div class="overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 ring-white/10">
        <div class="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span class="h-2.5 w-2.5 rounded-full bg-rose-400"></span>
          <span class="h-2.5 w-2.5 rounded-full bg-amber-400"></span>
          <span class="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
          <span class="ml-2 flex items-center gap-1.5 text-[11px] font-medium text-slate-400">${icon('terminal', 'h-3.5 w-3.5')} frameblock — terminal</span>
        </div>
        <div class="space-y-3 p-5 font-mono text-sm">
          <div class="flex items-center gap-2 text-slate-400">
            <span class="text-emerald-400">$</span>
            <span class="fb-anim-typing whitespace-nowrap text-emerald-300">npx frameblock build --watch</span>
            <span class="fb-anim-caret inline-block h-4 w-2 bg-emerald-300"></span>
          </div>
          <p class="fb-anim-fade-up fb-delay-6 flex items-center gap-2 text-slate-300">${icon('check', 'h-4 w-4 text-emerald-400')} Parsed 111 section demos</p>
          <p class="fb-anim-fade-up fb-delay-8 flex items-center gap-2 text-slate-300">${icon('check', 'h-4 w-4 text-emerald-400')} Compiled responsive styles</p>
          <p class="fb-anim-fade-up fb-delay-10 flex items-center gap-2 text-slate-300">${icon('check', 'h-4 w-4 text-emerald-400')} Exported standalone HTML</p>
          <div class="fb-anim-fade-in fb-delay-12 mt-4 flex items-center gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-3 py-2.5 text-xs font-medium text-emerald-300">
            <span class="relative flex h-2 w-2">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
            </span>
            Watching for changes…
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'progress-motion',
      label: 'Animated Progress',
      icon: 'Gauge',
      description: 'Growing bars, equalizer wave and indeterminate loader',
      tags: ['animation', 'motion', 'progress', 'bar', 'chart', 'loading', 'stats'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Animated progress</span>
      <h2 class="${H2} mt-4">Motion that shows momentum</h2>
      <p class="${LEAD} mt-4">Bars grow from zero on load, equalizer bars bounce in sequence and an indeterminate track signals work in progress.</p>
    </div>
    <div class="mt-12 grid gap-5 sm:grid-cols-2">
      <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 class="text-sm font-semibold text-slate-900">Project progress</h3>
        <div class="mt-5 space-y-4">
          <div>
            <div class="flex items-center justify-between text-sm"><span class="font-medium text-slate-700">Design</span><span class="font-semibold text-indigo-600">82%</span></div>
            <div class="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100"><div class="fb-anim-grow h-full rounded-full bg-indigo-600" style="--fb-to: 82%"></div></div>
          </div>
          <div>
            <div class="flex items-center justify-between text-sm"><span class="font-medium text-slate-700">Build</span><span class="font-semibold text-indigo-600">64%</span></div>
            <div class="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100"><div class="fb-anim-grow fb-delay-3 h-full rounded-full bg-indigo-500" style="--fb-to: 64%"></div></div>
          </div>
          <div>
            <div class="flex items-center justify-between text-sm"><span class="font-medium text-slate-700">Review</span><span class="font-semibold text-indigo-600">41%</span></div>
            <div class="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100"><div class="fb-anim-grow fb-delay-6 h-full rounded-full bg-indigo-400" style="--fb-to: 41%"></div></div>
          </div>
        </div>
      </div>
      <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-semibold text-slate-900">Live activity</h3>
          <span class="flex items-center gap-1.5 text-xs font-semibold text-emerald-600"><span class="fb-anim-blink inline-block h-2 w-2 rounded-full bg-emerald-500"></span> Live</span>
        </div>
        <div class="mt-6 flex h-24 items-end justify-between gap-1.5">
          <span class="fb-anim-bar h-full w-full rounded-t-md bg-indigo-500" style="animation-delay: 0ms"></span>
          <span class="fb-anim-bar h-full w-full rounded-t-md bg-indigo-500" style="animation-delay: 120ms"></span>
          <span class="fb-anim-bar h-full w-full rounded-t-md bg-indigo-400" style="animation-delay: 240ms"></span>
          <span class="fb-anim-bar h-full w-full rounded-t-md bg-indigo-600" style="animation-delay: 360ms"></span>
          <span class="fb-anim-bar h-full w-full rounded-t-md bg-indigo-400" style="animation-delay: 480ms"></span>
          <span class="fb-anim-bar h-full w-full rounded-t-md bg-indigo-500" style="animation-delay: 600ms"></span>
          <span class="fb-anim-bar h-full w-full rounded-t-md bg-indigo-300" style="animation-delay: 720ms"></span>
          <span class="fb-anim-bar h-full w-full rounded-t-md bg-indigo-500" style="animation-delay: 840ms"></span>
          <span class="fb-anim-bar h-full w-full rounded-t-md bg-indigo-400" style="animation-delay: 960ms"></span>
          <span class="fb-anim-bar h-full w-full rounded-t-md bg-indigo-600" style="animation-delay: 1080ms"></span>
        </div>
        <p class="mt-4 text-xs text-slate-500">Ten bars scaled with staggered delays to read like a gentle equalizer.</p>
      </div>
      <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div class="flex items-center gap-3">
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">${icon('loader-circle', 'h-5 w-5 animate-spin')}</span>
          <div><h3 class="text-sm font-semibold text-slate-900">Uploading assets</h3><p class="text-xs text-slate-500">Indeterminate track with a sliding segment.</p></div>
        </div>
        <div class="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-100">
          <div class="fb-anim-indeterminate h-full w-1/3 rounded-full bg-indigo-600"></div>
        </div>
        <p class="mt-3 text-xs text-slate-500">No percentage needed when the total is unknown.</p>
      </div>
      <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 class="text-sm font-semibold text-slate-900">Deployment pipeline</h3>
        <div class="mt-4 space-y-3">
          <div class="fb-anim-pop flex items-center gap-3 text-sm text-slate-700"><span class="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">${icon('check', 'h-3.5 w-3.5')}</span> Assets optimized</div>
          <div class="fb-anim-pop fb-delay-3 flex items-center gap-3 text-sm text-slate-700"><span class="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">${icon('check', 'h-3.5 w-3.5')}</span> HTML generated</div>
          <div class="fb-anim-pop fb-delay-6 flex items-center gap-3 text-sm text-slate-700"><span class="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">${icon('rocket', 'h-3.5 w-3.5')}</span> Publishing to edge</div>
        </div>
        <p class="mt-4 text-xs text-slate-500">Steps pop in with short delays as the deploy advances.</p>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'floating-cards',
      label: 'Floating Cards',
      icon: 'Layers',
      description: 'Cards drifting at different speeds with animated icons',
      tags: ['animation', 'motion', 'float', 'cards', 'icons', 'svg', 'hover'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">Floating motion</span>
      <h2 class="${H2} mt-4">Cards with a calm, drifting rhythm</h2>
      <p class="${LEAD} mt-4">Three timelines float at different speeds while their SVG icons wiggle, swing and pulse. Hover a card to pause it.</p>
    </div>
    <div class="mt-16 grid gap-6 md:grid-cols-3">
      <div class="fb-anim-float fb-pause-hover rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/70">
        <span class="fb-anim-swing flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">${icon('wand-sparkles', 'h-7 w-7')}</span>
        <span class="fb-anim-tilt fb-delay-2 mt-5 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-700">${icon('sparkles', 'h-3.5 w-3.5')} Float</span>
        <h3 class="mt-3 text-lg font-semibold text-slate-900">Magical details</h3>
        <p class="mt-2 text-sm leading-6 text-slate-600">A slow vertical drift adds depth to brand stories and product highlights.</p>
      </div>
      <div class="fb-anim-float-slow fb-delay-3 fb-pause-hover rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/70">
        <span class="fb-anim-wiggle flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">${icon('bell', 'h-7 w-7')}</span>
        <span class="fb-anim-tilt fb-delay-4 mt-5 inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-rose-600">${icon('activity', 'h-3.5 w-3.5')} Wiggle</span>
        <h3 class="mt-3 text-lg font-semibold text-slate-900">Friendly alerts</h3>
        <p class="mt-2 text-sm leading-6 text-slate-600">A light wiggle gives announcements personality without stealing focus.</p>
      </div>
      <div class="fb-anim-float-fast fb-delay-6 fb-pause-hover rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/70">
        <span class="fb-anim-heartbeat flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-500">${icon('heart', 'h-7 w-7')}</span>
        <span class="fb-anim-tilt fb-delay-8 mt-5 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-700">${icon('heart', 'h-3.5 w-3.5')} Beat</span>
        <h3 class="mt-3 text-lg font-semibold text-slate-900">Warm social proof</h3>
        <p class="mt-2 text-sm leading-6 text-slate-600">A gentle heartbeat makes ratings and testimonials feel more human.</p>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'shimmer-cards',
      label: 'Shimmer Sweep',
      icon: 'Sparkles',
      description: 'Cards with a sweeping light sheen and glowing accent',
      tags: ['animation', 'motion', 'shimmer', 'shine', 'cards', 'glow', 'icons', 'svg'],
      html: `<section class="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">${icon('sparkles', 'h-3.5 w-3.5')} Shimmer</span>
      <h2 class="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Let light sweep across the surface</h2>
      <p class="mt-4 text-lg leading-8 text-slate-300">A diagonal sheen travels across each card on a staggered loop, paired with a soft glow on the highlighted plan.</p>
    </div>
    <div class="mt-12 grid gap-5 md:grid-cols-3">
      <div class="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6">
        <span class="fb-anim-shimmer pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent"></span>
        <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-indigo-300">${icon('zap', 'h-6 w-6')}</span>
        <h3 class="mt-5 text-lg font-semibold text-white">Starter</h3>
        <p class="mt-2 text-sm leading-6 text-slate-400">A subtle sheen that hints at an interactive, premium surface.</p>
        <a href="#" class="group mt-5 inline-flex items-center gap-1 text-sm font-semibold text-indigo-300">Choose plan ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover:translate-x-1')}</a>
      </div>
      <div class="relative overflow-hidden rounded-2xl border border-indigo-400/40 bg-indigo-500/10 p-6 shadow-lg shadow-indigo-950/50">
        <span class="fb-anim-shimmer fb-delay-4 pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-white/15 to-transparent"></span>
        <span class="fb-anim-glow flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500 text-white">${icon('rocket', 'h-6 w-6')}</span>
        <h3 class="mt-5 flex items-center gap-2 text-lg font-semibold text-white">Growth <span class="fb-anim-blink rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">Popular</span></h3>
        <p class="mt-2 text-sm leading-6 text-indigo-100">Glowing icon badge plus a second shimmer pass for the featured plan.</p>
        <a href="#" class="group mt-5 inline-flex items-center gap-1 text-sm font-semibold text-white">Choose plan ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover:translate-x-1')}</a>
      </div>
      <div class="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6">
        <span class="fb-anim-shimmer fb-delay-8 pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent"></span>
        <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-emerald-300">${icon('shield-check', 'h-6 w-6')}</span>
        <h3 class="mt-5 text-lg font-semibold text-white">Scale</h3>
        <p class="mt-2 text-sm leading-6 text-slate-400">The sheen repeats calmly so multiple cards never feel synchronized.</p>
        <a href="#" class="group mt-5 inline-flex items-center gap-1 text-sm font-semibold text-emerald-300">Choose plan ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover:translate-x-1')}</a>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'pulse-cta',
      label: 'Pulse CTA',
      icon: 'Play',
      description: 'Ripple rings, glowing play button and shine CTA',
      tags: ['animation', 'motion', 'cta', 'pulse', 'ripple', 'glow', 'shine', 'hover', 'icons', 'svg'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
    <div class="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
      <div class="pointer-events-none absolute -left-16 top-0 h-52 w-52 rounded-full bg-indigo-600/25 blur-3xl"></div>
      <div class="pointer-events-none absolute -right-12 bottom-0 h-48 w-48 rounded-full bg-emerald-500/15 blur-3xl"></div>
      <span class="fb-anim-float pointer-events-none absolute right-8 top-8 text-indigo-300">${icon('sparkles', 'h-5 w-5')}</span>
      <span class="fb-anim-float-slow fb-delay-4 pointer-events-none absolute left-10 top-12 text-emerald-300">${icon('sparkles', 'h-4 w-4')}</span>
      <div class="relative">
        <div class="relative mx-auto flex h-20 w-20 items-center justify-center">
          <span class="fb-anim-ripple absolute inline-flex h-full w-full rounded-full bg-indigo-500/40"></span>
          <span class="fb-anim-ripple fb-delay-8 absolute inline-flex h-full w-full rounded-full bg-indigo-500/30"></span>
          <button type="button" aria-label="Play product tour" class="fb-anim-glow group relative flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-white shadow-xl transition hover:bg-indigo-500">
            ${icon('play', 'h-6 w-6 fill-white transition-transform duration-300 group-hover:scale-110')}
          </button>
        </div>
        <h2 class="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">See the builder in motion</h2>
        <p class="mx-auto mt-4 max-w-xl text-lg leading-8 text-slate-300">Ripple rings, a glowing play button and a shine sweep on the primary action guide attention straight to the call to action.</p>
        <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#" class="fb-hover-shine group inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50">Start building ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover:translate-x-1')}</a>
          <a href="#" class="group inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"><span class="fb-group-wiggle inline-flex">${icon('bell', 'h-4 w-4')}</span> Notify me</a>
        </div>
        <p class="mt-6 inline-flex items-center gap-2 text-xs font-medium text-slate-400"><span class="fb-anim-blink inline-block h-2 w-2 rounded-full bg-emerald-400"></span> Launching with limited beta spots</p>
      </div>
    </div>
  </div>
</section>`,
    },
  ],
}
