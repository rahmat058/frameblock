import { icon } from '@/lib/icons'

const category = 'micro-interactions'

const iconBtn =
  'flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 active:scale-90'

export const microInteractionsDef = {
  kind: 'block',
  id: 'micro-interactions',
  label: 'Micro Interaction',
  category,
  icon: 'MousePointerClick',
  description: 'Animated icon buttons, toggles and hover feedback with SVG icons',
  variants: [
    {
      id: 'icon-actions',
      label: 'Icon Actions',
      icon: 'MousePointerClick',
      description: 'Round icon buttons with distinct hover animations',
      tags: ['micro-interaction', 'animation', 'buttons', 'icons', 'svg', 'hover'],
      html: `<div class="flex flex-wrap items-center gap-3">
  <button type="button" aria-label="Search" class="${iconBtn} group hover:scale-105">
    ${icon('search', 'h-5 w-5 transition-transform duration-300 group-hover:scale-110')}
  </button>
  <button type="button" aria-label="Like" class="${iconBtn} group hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600">
    ${icon('heart', 'h-5 w-5 transition-all duration-300 group-hover:scale-125 group-hover:fill-rose-500')}
  </button>
  <button type="button" aria-label="Bookmark" class="${iconBtn} group hover:border-amber-200 hover:bg-amber-50 hover:text-amber-600">
    ${icon('bookmark', 'h-5 w-5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:fill-amber-500')}
  </button>
  <button type="button" aria-label="Share" class="${iconBtn} group hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-600">
    ${icon('share-2', 'h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5')}
  </button>
  <button type="button" aria-label="Settings" class="${iconBtn} group hover:text-indigo-600">
    ${icon('settings', 'h-5 w-5 transition-transform duration-500 group-hover:rotate-90')}
  </button>
  <p class="w-full text-xs text-slate-500">Hover each SVG icon button to see its motion state.</p>
</div>`,
    },
    {
      id: 'cta-buttons',
      label: 'CTA Buttons',
      icon: 'MousePointerClick',
      description: 'Buttons with sliding, flying and pulsing SVG icons',
      tags: ['micro-interaction', 'animation', 'buttons', 'icons', 'svg', 'hover', 'cta'],
      html: `<div class="flex flex-wrap items-center gap-3">
  <a href="#" class="group/cta inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-indigo-500 hover:shadow-md active:scale-95">
    Get started ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-1')}
  </a>
  <a href="#" class="group/send inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95">
    ${icon('send', 'h-4 w-4 transition-transform duration-300 group-hover/send:-translate-y-0.5 group-hover/send:translate-x-0.5')} Send message
  </a>
  <a href="#" class="group/glow inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-slate-800 hover:shadow-md active:scale-95">
    ${icon('sparkles', 'h-4 w-4 text-indigo-300 transition-transform duration-300 group-hover/glow:rotate-12 group-hover/glow:scale-125')} Try it free
  </a>
</div>`,
    },
    {
      id: 'like-bookmark',
      label: 'Like & Bookmark',
      icon: 'Heart',
      description: 'Reaction buttons with fill and scale feedback',
      tags: ['micro-interaction', 'animation', 'like', 'bookmark', 'icons', 'svg', 'hover'],
      html: `<div class="flex flex-wrap items-center gap-3">
  <button type="button" class="group/like inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition-all duration-300 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 active:scale-95">
    ${icon('heart', 'h-4 w-4 transition-all duration-300 group-hover/like:scale-125 group-hover/like:fill-rose-500')}
    <span>2.4k likes</span>
  </button>
  <button type="button" class="group/book inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition-all duration-300 hover:border-amber-200 hover:bg-amber-50 hover:text-amber-700 active:scale-95">
    ${icon('bookmark', 'h-4 w-4 transition-all duration-300 group-hover/book:-translate-y-0.5 group-hover/book:fill-amber-500')}
    <span>Save article</span>
  </button>
  <button type="button" class="group/star inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95">
    ${icon('star', 'h-4 w-4 transition-transform duration-500 group-hover/star:rotate-45 group-hover/star:scale-110')}
    <span>Rate</span>
  </button>
</div>`,
    },
    {
      id: 'pref-toggles',
      label: 'Preference Toggles',
      icon: 'SlidersHorizontal',
      description: 'Animated switch rows built with real checkboxes',
      tags: ['micro-interaction', 'animation', 'toggle', 'switch', 'form', 'interactive'],
      html: `<div class="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
  <label class="flex cursor-pointer items-center justify-between gap-4 px-4 py-3.5">
    <span>
      <span class="block text-sm font-medium text-slate-900">Email notifications</span>
      <span class="block text-xs text-slate-500">Get an email when a teammate mentions you.</span>
    </span>
    <span class="relative inline-flex shrink-0">
      <input type="checkbox" class="peer sr-only" checked>
      <span class="relative block h-6 w-11 rounded-full bg-slate-300 transition-colors duration-300 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform after:duration-300 peer-checked:bg-indigo-600 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-300"></span>
    </span>
  </label>
  <label class="flex cursor-pointer items-center justify-between gap-4 px-4 py-3.5">
    <span>
      <span class="block text-sm font-medium text-slate-900">Weekly digest</span>
      <span class="block text-xs text-slate-500">A Monday summary of activity in your workspace.</span>
    </span>
    <span class="relative inline-flex shrink-0">
      <input type="checkbox" class="peer sr-only">
      <span class="relative block h-6 w-11 rounded-full bg-slate-300 transition-colors duration-300 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform after:duration-300 peer-checked:bg-indigo-600 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-300"></span>
    </span>
  </label>
  <label class="flex cursor-pointer items-center justify-between gap-4 px-4 py-3.5">
    <span>
      <span class="block text-sm font-medium text-slate-900">Product updates</span>
      <span class="block text-xs text-slate-500">Occasional notes when new features ship.</span>
    </span>
    <span class="relative inline-flex shrink-0">
      <input type="checkbox" class="peer sr-only" checked>
      <span class="relative block h-6 w-11 rounded-full bg-slate-300 transition-colors duration-300 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform after:duration-300 peer-checked:bg-indigo-600 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-300"></span>
    </span>
  </label>
</div>`,
    },
    {
      id: 'copy-share',
      label: 'Copy & Share',
      icon: 'Copy',
      description: 'Icon swap and action buttons with hover motion',
      tags: ['micro-interaction', 'animation', 'copy', 'share', 'download', 'icons', 'svg', 'hover'],
      html: `<div class="flex flex-wrap items-center gap-3">
  <button type="button" class="group/copy inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 active:scale-95">
    <span class="relative flex h-4 w-4">
      ${icon('copy', 'absolute inset-0 h-4 w-4 transition-all duration-200 group-hover/copy:scale-50 group-hover/copy:opacity-0')}
      ${icon('check', 'absolute inset-0 h-4 w-4 scale-50 text-emerald-600 opacity-0 transition-all duration-200 group-hover/copy:scale-100 group-hover/copy:opacity-100')}
    </span>
    Copy link
  </button>
  <button type="button" class="group/share inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md active:translate-y-0 active:scale-95">
    ${icon('share-2', 'h-4 w-4 transition-transform duration-300 group-hover/share:rotate-12')}
    Share
  </button>
  <button type="button" class="group/dl inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-indigo-500 hover:shadow-md active:scale-95">
    ${icon('download', 'h-4 w-4 transition-transform duration-300 group-hover/dl:translate-y-0.5')}
    Download
  </button>
</div>`,
    },
    {
      id: 'loading-refresh',
      label: 'Loading & Refresh',
      icon: 'RefreshCcw',
      description: 'Refresh and busy buttons with spinning SVG icons',
      tags: ['micro-interaction', 'animation', 'loading', 'refresh', 'spinner', 'icons', 'svg'],
      html: `<div class="flex flex-wrap items-center gap-3">
  <button type="button" class="group/refresh inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95">
    ${icon('refresh-ccw', 'h-4 w-4 transition-transform duration-500 group-hover/refresh:-rotate-180')}
    Refresh data
  </button>
  <button type="button" disabled class="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white opacity-80">
    <span class="flex animate-spin">${icon('loader-circle', 'h-4 w-4')}</span>
    Publishing…
  </button>
  <button type="button" class="group/sync inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-slate-800 active:scale-95">
    ${icon('rotate-cw', 'h-4 w-4 transition-transform duration-500 group-hover/sync:rotate-180')}
    Sync now
  </button>
</div>`,
    },
    {
      id: 'shine-button',
      label: 'Shine Button',
      icon: 'Sparkles',
      description: 'Buttons with a light sheen sweeping across on hover',
      tags: ['micro-interaction', 'animation', 'shine', 'shimmer', 'buttons', 'hover', 'icons', 'svg'],
      html: `<div class="flex flex-wrap items-center gap-3">
  <a href="#" class="fb-hover-shine group inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-indigo-500 hover:shadow-md active:scale-95">
    Get started ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover:translate-x-1')}
  </a>
  <a href="#" class="fb-hover-shine group inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-slate-800 hover:shadow-md active:scale-95">
    ${icon('play', 'h-4 w-4 transition-transform duration-300 group-hover:scale-110')} Watch the tour
  </a>
  <a href="#" class="fb-hover-shine group inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-emerald-500 hover:shadow-md active:scale-95">
    ${icon('sparkles', 'h-4 w-4 transition-transform duration-300 group-hover:rotate-12')} Upgrade
  </a>
</div>`,
    },
    {
      id: 'hover-reveal',
      label: 'Hover Reveal',
      icon: 'Layers',
      description: 'Card with overlay content that slides in on hover',
      tags: ['micro-interaction', 'animation', 'hover', 'reveal', 'card', 'overlay', 'icons', 'svg'],
      html: `<div class="group relative w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
  <div class="p-6">
    <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-transform duration-300 group-hover:scale-110">${icon('layers', 'h-5 w-5')}</span>
    <h3 class="mt-4 text-lg font-semibold text-slate-900">Design system starter</h3>
    <p class="mt-2 text-sm leading-6 text-slate-600">Tokens, components and motion patterns in one tidy kit. Hover to reveal the quick action.</p>
  </div>
  <div class="absolute inset-0 flex translate-y-4 flex-col items-center justify-center gap-3 bg-slate-950/90 p-6 text-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
    ${icon('eye', 'h-6 w-6 text-indigo-300')}
    <p class="text-sm font-medium text-white">Preview the full kit</p>
    <button type="button" class="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500">Open case study ${icon('arrow-right', 'h-4 w-4')}</button>
  </div>
</div>`,
    },
    {
      id: 'expanding-search',
      label: 'Expanding Search',
      icon: 'Search',
      description: 'Search input that expands and highlights on focus',
      tags: ['micro-interaction', 'animation', 'search', 'input', 'focus', 'form', 'icons', 'svg'],
      html: `<div class="w-full max-w-md">
  <label class="group flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 shadow-sm transition-all duration-300 focus-within:border-indigo-400 focus-within:shadow-md focus-within:ring-2 focus-within:ring-indigo-100 hover:border-indigo-300">
    ${icon('search', 'h-4 w-4 shrink-0 text-slate-400 transition-colors duration-300 group-focus-within:text-indigo-600')}
    <input type="search" placeholder="Search the library..." class="w-36 bg-transparent text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:w-64 sm:w-44 sm:focus:w-72">
    <kbd class="hidden shrink-0 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-400 sm:block">⌘K</kbd>
  </label>
  <p class="mt-2 text-xs text-slate-500">Focus the field to expand it, tint the icon and lift the ring.</p>
</div>`,
    },
    {
      id: 'floating-label',
      label: 'Floating Label',
      icon: 'TextCursorInput',
      description: 'Inputs whose labels float above the text on focus',
      tags: ['micro-interaction', 'animation', 'form', 'input', 'label', 'focus', 'floating'],
      html: `<div class="w-full max-w-sm space-y-4">
  <div class="relative">
    <input id="fb-float-email" type="email" placeholder=" " class="peer w-full rounded-lg border border-slate-300 bg-white px-3.5 pb-2 pt-5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200">
    <label for="fb-float-email" class="pointer-events-none absolute left-3.5 top-3.5 text-sm text-slate-500 transition-all duration-200 peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-indigo-600 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs">Email address</label>
  </div>
  <div class="relative">
    <input id="fb-float-name" type="text" placeholder=" " class="peer w-full rounded-lg border border-slate-300 bg-white px-3.5 pb-2 pt-5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200">
    <label for="fb-float-name" class="pointer-events-none absolute left-3.5 top-3.5 text-sm text-slate-500 transition-all duration-200 peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-indigo-600 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs">Full name</label>
  </div>
  <button type="button" class="group inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-indigo-500 hover:shadow-md active:scale-95">
    Continue ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover:translate-x-1')}
  </button>
</div>`,
    },
    {
      id: 'reactive-icons',
      label: 'Reactive Icons',
      icon: 'Bell',
      description: 'Buttons whose SVG icons wiggle, shake or pop on hover',
      tags: ['micro-interaction', 'animation', 'hover', 'icons', 'svg', 'buttons', 'wiggle', 'shake'],
      html: `<div class="flex flex-wrap items-center gap-3">
  <button type="button" class="group inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700">
    <span class="fb-group-wiggle inline-flex">${icon('bell', 'h-4 w-4')}</span>
    Notifications
    <span class="rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-bold text-white">3</span>
  </button>
  <button type="button" class="group inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600">
    <span class="fb-group-heartbeat inline-flex">${icon('heart', 'h-4 w-4')}</span>
    Loved
  </button>
  <button type="button" class="group inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-amber-200 hover:bg-amber-50 hover:text-amber-700">
    <span class="fb-group-shake inline-flex">${icon('thumbs-up', 'h-4 w-4')}</span>
    Boost
  </button>
  <button type="button" class="group inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-amber-200 hover:bg-amber-50 hover:text-amber-700">
    <span class="fb-group-pop inline-flex">${icon('star', 'h-4 w-4')}</span>
    Favorite
  </button>
  <button type="button" class="group inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-slate-800 active:scale-95">
    Continue <span class="fb-group-bounce-x inline-flex">${icon('arrow-right', 'h-4 w-4')}</span>
  </button>
</div>`,
    },
    {
      id: 'animated-links',
      label: 'Animated Links',
      icon: 'Link',
      description: 'Text links with growing underlines and nudging icons',
      tags: ['micro-interaction', 'animation', 'links', 'underline', 'hover', 'icons', 'svg'],
      html: `<div class="flex flex-col gap-4">
  <a href="#" class="group inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-indigo-600">
    <span class="relative">Read the documentation<span class="absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full bg-indigo-600 transition-all duration-300 group-hover:w-full"></span></span>
    ${icon('arrow-right', 'h-4 w-4 transition-transform duration-300 group-hover:translate-x-1')}
  </a>
  <a href="#" class="group inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-slate-700">
    <span class="relative">View the changelog<span class="absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full bg-slate-700 transition-all duration-300 group-hover:w-full"></span></span>
    ${icon('external-link', 'h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5')}
  </a>
  <a href="#" class="group inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-emerald-600">
    <span class="relative">Watch the demo<span class="absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full bg-emerald-600 transition-all duration-300 group-hover:w-full"></span></span>
    ${icon('play', 'h-4 w-4 transition-transform duration-300 group-hover:scale-125')}
  </a>
  <p class="text-xs text-slate-500">Underlines grow from the left while trailing SVG icons nudge forward.</p>
</div>`,
    },
  ],
}
