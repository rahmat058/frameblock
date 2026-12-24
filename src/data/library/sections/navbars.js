import { icon } from '@/lib/icons'
import { imgTag } from '../shared.js'

const links = ['Features', 'Pricing', 'Resources', 'About']
const brandMark = `<span class="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">${icon('layers', 'h-4 w-4')}</span>`
const desktopLink = (l, active = false) =>
  `<a href="#" class="text-sm font-medium ${active ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'}">${l}</a>`
const mobileLink = (l) =>
  `<a href="#" class="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">${l}</a>`
const ctaSm =
  'inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500'

export const navbarsDef = {
  kind: 'block',
  id: 'navbars',
  label: 'Navbar',
  category: 'sections',
  icon: 'PanelTop',
  description: 'Responsive navigation bars with mobile menus',
  variants: [
    {
      id: 'light',
      label: 'Light',
      icon: 'PanelTop',
      description: 'Clean light navigation with links and CTA',
      tags: ['navbar', 'navigation', 'light', 'responsive'],
      html: `<nav data-navbar class="border-b border-slate-200 bg-white">
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="flex h-16 items-center justify-between">
      <a href="#" class="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900">${brandMark} Northwind</a>
      <div class="hidden items-center gap-8 md:flex">${links.map((l, i) => desktopLink(l, i === 0)).join('')}</div>
      <div class="hidden items-center gap-4 md:flex">
        <a href="#" class="text-sm font-medium text-slate-600 hover:text-slate-900">Sign in</a>
        <a href="#" class="${ctaSm}">Get started</a>
      </div>
      <button type="button" data-nav-toggle aria-expanded="false" aria-label="Toggle menu" class="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 md:hidden">${icon('menu', 'h-5 w-5')}</button>
    </div>
    <div data-mobile-menu class="hidden pb-4 md:hidden">
      <div class="flex flex-col gap-1">${links.map((l) => mobileLink(l)).join('')}</div>
      <div class="mt-3 flex items-center gap-3 border-t border-slate-200 pt-3">
        <a href="#" class="text-sm font-medium text-slate-600">Sign in</a>
        <a href="#" class="${ctaSm}">Get started</a>
      </div>
    </div>
  </div>
</nav>`,
    },
    {
      id: 'dark',
      label: 'Dark',
      icon: 'Moon',
      description: 'Dark navigation bar with light CTA',
      tags: ['navbar', 'navigation', 'dark', 'responsive'],
      html: `<nav data-navbar class="bg-slate-950">
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="flex h-16 items-center justify-between">
      <a href="#" class="flex items-center gap-2 text-lg font-bold tracking-tight text-white">${brandMark} Northwind</a>
      <div class="hidden items-center gap-8 md:flex">
        <a href="#" class="text-sm font-medium text-white">Home</a>
        ${links.slice(0, 3).map((l) => `<a href="#" class="text-sm font-medium text-slate-400 transition hover:text-white">${l}</a>`).join('')}
      </div>
      <div class="hidden items-center gap-3 md:flex">
        <a href="#" class="text-sm font-medium text-slate-300 hover:text-white">Log in</a>
        <a href="#" class="inline-flex items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">Sign up free</a>
      </div>
      <button type="button" data-nav-toggle aria-expanded="false" aria-label="Toggle menu" class="rounded-lg p-2 text-slate-300 transition hover:bg-white/10 md:hidden">${icon('menu', 'h-5 w-5')}</button>
    </div>
    <div data-mobile-menu class="hidden pb-4 md:hidden">
      <div class="flex flex-col gap-1">
        <a href="#" class="block rounded-lg px-3 py-2 text-sm font-medium text-white hover:bg-white/10">Home</a>
        ${links.slice(0, 3).map((l) => `<a href="#" class="block rounded-lg px-3 py-2 text-sm font-medium text-slate-400 hover:bg-white/10 hover:text-white">${l}</a>`).join('')}
      </div>
      <a href="#" class="mt-3 inline-flex items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900">Sign up free</a>
    </div>
  </div>
</nav>`,
    },
    {
      id: 'with-cta',
      label: 'With CTA',
      icon: 'Megaphone',
      description: 'Navigation with prominent action buttons',
      tags: ['navbar', 'navigation', 'cta', 'responsive'],
      html: `<nav data-navbar class="bg-white shadow-sm">
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="flex h-16 items-center justify-between">
      <a href="#" class="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900">${brandMark} Brightpath</a>
      <div class="hidden items-center gap-8 md:flex">${links.map((l) => desktopLink(l)).join('')}</div>
      <div class="hidden items-center gap-3 md:flex">
        <a href="#" class="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">${icon('phone', 'h-4 w-4')} Contact sales</a>
        <a href="#" class="${ctaSm}">Start free trial</a>
      </div>
      <button type="button" data-nav-toggle aria-expanded="false" aria-label="Toggle menu" class="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 md:hidden">${icon('menu', 'h-5 w-5')}</button>
    </div>
    <div data-mobile-menu class="hidden pb-4 md:hidden">
      <div class="flex flex-col gap-1">${links.map((l) => mobileLink(l)).join('')}</div>
      <div class="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-3">
        <a href="#" class="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">Contact sales</a>
        <a href="#" class="${ctaSm}">Start free trial</a>
      </div>
    </div>
  </div>
</nav>`,
    },
    {
      id: 'centered-logo',
      label: 'Centered Logo',
      icon: 'LayoutTemplate',
      description: 'Brand centered between left and right links',
      tags: ['navbar', 'centered', 'two-sided', 'responsive'],
      html: `<nav data-navbar class="border-b border-slate-200 bg-white">
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="flex h-16 items-center justify-between md:grid md:grid-cols-3">
      <div class="hidden items-center gap-6 md:flex">${['Features', 'Pricing'].map((l) => desktopLink(l)).join('')}</div>
      <a href="#" class="flex items-center justify-center gap-2 text-lg font-bold tracking-tight text-slate-900">${brandMark} Kestrel</a>
      <div class="hidden items-center justify-end gap-6 md:flex">
        ${['Resources', 'About'].map((l) => desktopLink(l)).join('')}
        <a href="#" class="${ctaSm}">Get started</a>
      </div>
      <button type="button" data-nav-toggle aria-expanded="false" aria-label="Toggle menu" class="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 md:hidden">${icon('menu', 'h-5 w-5')}</button>
    </div>
    <div data-mobile-menu class="hidden pb-4 md:hidden">
      <div class="flex flex-col gap-1">${links.map((l) => mobileLink(l)).join('')}</div>
      <a href="#" class="${ctaSm} mt-3 w-full">Get started</a>
    </div>
  </div>
</nav>`,
    },
    {
      id: 'with-search',
      label: 'With Search',
      icon: 'Search',
      description: 'Navigation with search field and account avatar',
      tags: ['navbar', 'search', 'app', 'responsive'],
      html: `<nav data-navbar class="border-b border-slate-200 bg-slate-50">
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="flex h-16 items-center gap-4">
      <a href="#" class="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900">${brandMark} Atlas</a>
      <div class="relative hidden max-w-xs flex-1 md:block lg:max-w-sm">
        <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">${icon('search', 'h-4 w-4')}</span>
        <input type="search" placeholder="Search docs..." class="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200">
      </div>
      <div class="ml-auto hidden items-center gap-6 md:flex">${links.slice(0, 3).map((l) => desktopLink(l)).join('')}</div>
      <div class="hidden items-center gap-3 md:flex">
        <button type="button" aria-label="Notifications" class="rounded-lg p-2 text-slate-500 hover:bg-slate-200">${icon('bell', 'h-4 w-4')}</button>
        <div class="h-9 w-9 overflow-hidden rounded-full ring-2 ring-white">${imgTag('navbar-avatar', { w: 96, h: 96, cls: 'h-full w-full object-cover' })}</div>
      </div>
      <button type="button" data-nav-toggle aria-expanded="false" aria-label="Toggle menu" class="ml-auto rounded-lg p-2 text-slate-600 transition hover:bg-slate-200 md:hidden">${icon('menu', 'h-5 w-5')}</button>
    </div>
    <div data-mobile-menu class="hidden pb-4 md:hidden">
      <div class="relative mb-3"><span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">${icon('search', 'h-4 w-4')}</span><input type="search" placeholder="Search docs..." class="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none"></div>
      <div class="flex flex-col gap-1">${links.slice(0, 3).map((l) => mobileLink(l)).join('')}</div>
    </div>
  </div>
</nav>`,
    },
    {
      id: 'topbar-nav',
      label: 'Top Bar + Nav',
      icon: 'Layers',
      description: 'Contact strip above the main navigation',
      tags: ['navbar', 'topbar', 'contact', 'responsive'],
      html: `<nav data-navbar>
  <div class="bg-slate-950 text-slate-300">
    <div class="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
      <div class="flex items-center gap-4">
        <span class="flex items-center gap-1.5">${icon('mail', 'h-4 w-4')} hello@example.com</span>
        <span class="hidden items-center gap-1.5 sm:flex">${icon('phone', 'h-4 w-4')} +1 (555) 014-2200</span>
      </div>
      <span class="hidden items-center gap-1.5 text-indigo-300 sm:flex">${icon('sparkles', 'h-4 w-4')} Free 14-day trial — no card required</span>
    </div>
  </div>
  <div class="border-b border-slate-200 bg-white">
    <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between">
        <a href="#" class="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900">${brandMark} Meridian</a>
        <div class="hidden items-center gap-8 md:flex">${links.map((l) => desktopLink(l)).join('')}</div>
        <div class="hidden items-center gap-3 md:flex">
          <a href="#" class="text-sm font-medium text-slate-600 hover:text-slate-900">Log in</a>
          <a href="#" class="${ctaSm}">Book a demo</a>
        </div>
        <button type="button" data-nav-toggle aria-expanded="false" aria-label="Toggle menu" class="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 md:hidden">${icon('menu', 'h-5 w-5')}</button>
      </div>
      <div data-mobile-menu class="hidden pb-4 md:hidden">
        <div class="flex flex-col gap-1">${links.map((l) => mobileLink(l)).join('')}</div>
        <a href="#" class="${ctaSm} mt-3 w-full">Book a demo</a>
      </div>
    </div>
  </div>
</nav>`,
    },
  ],
}
