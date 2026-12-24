import { icon } from '@/lib/icons'

export const CONTAINER = 'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8'
export const CONTAINER_MEDIUM = 'mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8'
export const CONTAINER_NARROW = 'mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8'

export const SECTION = 'py-16 sm:py-24'
export const SECTION_SM = 'py-12 sm:py-16'
export const SECTION_LG = 'py-20 sm:py-32'

export const H1 = 'text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl'
export const H2 = 'text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl'
export const H3 = 'text-xl font-semibold text-slate-900'
export const LEAD = 'text-lg leading-8 text-slate-600'

export const EYEBROW =
  'inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700'

export const CARD = 'rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'

export const BTN_PRIMARY =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'
export const BTN_SECONDARY =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50'
export const BTN_OUTLINE =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-indigo-600 px-5 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50'
export const BTN_LIGHT =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50'
export const BTN_GHOST_LIGHT =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10'

export function shell(inner, { bg = 'bg-white', pad = SECTION, max = CONTAINER, extra = '' } = {}) {
  return `<section class="${bg} ${pad} ${extra}"><div class="${max}">${inner}</div></section>`
}

export function iconBox(name, tone = 'bg-indigo-50 text-indigo-600', cls = 'h-6 w-6') {
  return `<span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tone}">${icon(name, cls)}</span>`
}

export function imgTag(seed, { w = 1200, h = 800, cls = 'h-full w-full object-cover', alt = 'Demo image' } = {}) {
  return `<img src="https://picsum.photos/seed/${seed}/${w}/${h}" alt="${alt}" class="${cls}" loading="lazy">`
}

export function avatarTag(seed, { cls = 'h-10 w-10 rounded-full object-cover', alt = 'Avatar' } = {}) {
  return `<img src="https://picsum.photos/seed/${seed}/96/96" alt="${alt}" class="${cls}" loading="lazy">`
}

export const CHECK = icon('circle-check', 'h-5 w-5 shrink-0 text-emerald-500')
export const ARROW = icon('arrow-right', 'h-4 w-4')
