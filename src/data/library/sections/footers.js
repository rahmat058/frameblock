import { icon } from '@/lib/icons'

const brandMark = `<span class="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">${icon('layers', 'h-4 w-4')}</span>`
const socialRow = (dark = false) =>
  `<div class="flex gap-2">${['globe', 'mail', 'share-2'].map((ic) => `<a href="#" aria-label="Social link" class="flex h-9 w-9 items-center justify-center rounded-lg ${dark ? 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white' : 'bg-slate-100 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600'}">${icon(ic, 'h-4 w-4')}</a>`).join('')}</div>`

const linkCol = (title, items, dark = false) => `<div>
  <h4 class="text-sm font-semibold ${dark ? 'text-white' : 'text-slate-900'}">${title}</h4>
  <ul class="mt-3 space-y-2 text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}">
    ${items.map((i) => `<li><a href="#" class="${dark ? 'hover:text-white' : 'hover:text-indigo-600'}">${i}</a></li>`).join('')}
  </ul>
</div>`

export const footersDef = {
  kind: 'block',
  id: 'footers',
  label: 'Footer',
  category: 'sections',
  icon: 'PanelBottom',
  description: 'Page footers with link columns, newsletters and socials',
  variants: [
    {
      id: 'four-column',
      label: '4-Column',
      icon: 'PanelBottom',
      description: 'Brand column and three link columns',
      tags: ['footer', 'columns', 'links'],
      html: `<footer class="border-t border-slate-200 bg-white">
  <div class="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
    <div class="grid gap-10 lg:grid-cols-5">
      <div class="lg:col-span-2">
        <a href="#" class="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900">${brandMark} Northwind</a>
        <p class="mt-3 max-w-xs text-sm leading-6 text-slate-500">A visual builder for teams who care about craft. Compose pages from polished sections and export clean HTML.</p>
        <div class="mt-5">${socialRow()}</div>
      </div>
      ${linkCol('Product', ['Features', 'Pricing', 'Templates', 'Changelog'])}
      ${linkCol('Company', ['About', 'Careers', 'Blog', 'Contact'])}
      ${linkCol('Resources', ['Docs', 'Guides', 'Support', 'Status'])}
    </div>
    <div class="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
      <span>© 2026 Northwind Inc. All rights reserved.</span>
      <div class="flex gap-5"><a href="#" class="hover:text-slate-900">Privacy</a><a href="#" class="hover:text-slate-900">Terms</a><a href="#" class="hover:text-slate-900">Cookies</a></div>
    </div>
  </div>
</footer>`,
    },
    {
      id: 'minimal',
      label: 'Minimal',
      icon: 'Minus',
      description: 'Compact brand, links and copyright',
      tags: ['footer', 'minimal', 'compact'],
      html: `<footer class="border-t border-slate-200 bg-white">
  <div class="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
    <a href="#" class="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900">${brandMark} Loop</a>
    <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
      <a href="#" class="hover:text-slate-900">Features</a>
      <a href="#" class="hover:text-slate-900">Pricing</a>
      <a href="#" class="hover:text-slate-900">Docs</a>
      <a href="#" class="hover:text-slate-900">Contact</a>
    </div>
    <span class="text-xs text-slate-400">© 2026 Loop Studio</span>
  </div>
</footer>`,
    },
    {
      id: 'newsletter-footer',
      label: 'Newsletter Footer',
      icon: 'Send',
      description: 'Footer with inline newsletter signup',
      tags: ['footer', 'newsletter', 'form'],
      html: `<footer class="bg-slate-50 pt-14">
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid gap-10 lg:grid-cols-2">
      <div>
        <a href="#" class="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900">${brandMark} Brightpath</a>
        <p class="mt-3 max-w-sm text-sm leading-6 text-slate-500">Join our list for monthly product notes, new sections and practical launch tips.</p>
        <form class="mt-5 flex max-w-sm gap-2">
          <input type="email" placeholder="you@company.com" class="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200">
          <button type="submit" class="inline-flex shrink-0 items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500">Join</button>
        </form>
      </div>
      <div class="grid gap-8 sm:grid-cols-3">
        ${linkCol('Product', ['Builder', 'Templates', 'Fonts', 'Export'])}
        ${linkCol('Company', ['About', 'Journal', 'Careers'])}
        ${linkCol('Support', ['Help center', 'Contact', 'Status'])}
      </div>
    </div>
    <div class="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-200 py-6 text-xs text-slate-500 sm:flex-row">
      <span>© 2026 Brightpath. All rights reserved.</span>
      <div class="flex gap-5"><a href="#">Privacy</a><a href="#">Terms</a></div>
    </div>
  </div>
</footer>`,
    },
    {
      id: 'dark',
      label: 'Dark',
      icon: 'Moon',
      description: 'Dark footer with four columns',
      tags: ['footer', 'dark', 'columns'],
      html: `<footer class="bg-slate-950">
  <div class="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
    <div class="grid gap-10 lg:grid-cols-5">
      <div class="lg:col-span-2">
        <a href="#" class="flex items-center gap-2 text-lg font-bold tracking-tight text-white">${brandMark} Kestrel</a>
        <p class="mt-3 max-w-xs text-sm leading-6 text-slate-400">Launch faster with a thoughtful visual builder and a library of 200+ polished demos.</p>
        <div class="mt-5">${socialRow(true)}</div>
      </div>
      ${linkCol('Product', ['Features', 'Pricing', 'Changelog'], true)}
      ${linkCol('Company', ['About', 'Blog', 'Careers'], true)}
      ${linkCol('Legal', ['Privacy', 'Terms', 'Security'], true)}
    </div>
    <div class="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
      <span>© 2026 Kestrel Labs Inc. All rights reserved.</span>
      <span>Made with care in Copenhagen</span>
    </div>
  </div>
</footer>`,
    },
    {
      id: 'centered',
      label: 'Centered',
      icon: 'LayoutTemplate',
      description: 'Centered brand, links and socials',
      tags: ['footer', 'centered', 'simple'],
      html: `<footer class="border-t border-slate-200 bg-white">
  <div class="mx-auto w-full max-w-5xl px-4 py-14 text-center sm:px-6 lg:px-8">
    <a href="#" class="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900">${brandMark} Atlas</a>
    <p class="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">Thoughtful tools for building the web. Start free and publish your first page today.</p>
    <div class="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm text-slate-600">
      <a href="#" class="hover:text-indigo-600">Features</a>
      <a href="#" class="hover:text-indigo-600">Pricing</a>
      <a href="#" class="hover:text-indigo-600">Documentation</a>
      <a href="#" class="hover:text-indigo-600">Blog</a>
      <a href="#" class="hover:text-indigo-600">Contact</a>
    </div>
    <div class="mt-6 flex justify-center">${socialRow()}</div>
    <p class="mt-8 text-xs text-slate-400">© 2026 Atlas Digital. All rights reserved.</p>
  </div>
</footer>`,
    },
    {
      id: 'contact-links',
      label: 'Contact + Links',
      icon: 'Phone',
      description: 'Footer with contact details and link columns',
      tags: ['footer', 'contact', 'links'],
      html: `<footer class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
    <div class="grid gap-10 lg:grid-cols-4">
      <div>
        <a href="#" class="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900">${brandMark} Meridian</a>
        <ul class="mt-5 space-y-3 text-sm text-slate-600">
          <li class="flex items-start gap-3">${icon('map-pin', 'h-4 w-4 mt-0.5 text-indigo-600')} <span>121 Market Street, San Francisco, CA 94103</span></li>
          <li class="flex items-center gap-3">${icon('mail', 'h-4 w-4 text-indigo-600')} <a href="mailto:hello@example.com" class="hover:text-indigo-600">hello@example.com</a></li>
          <li class="flex items-center gap-3">${icon('phone', 'h-4 w-4 text-indigo-600')} <a href="tel:+15550142200" class="hover:text-indigo-600">+1 (555) 014-2200</a></li>
        </ul>
      </div>
      ${linkCol('Product', ['Sections', 'Components', 'Fonts', 'Templates'])}
      ${linkCol('Resources', ['Getting started', 'FAQ', 'Support', 'Changelog'])}
      ${linkCol('Company', ['About us', 'Journal', 'Partners', 'Contact'])}
    </div>
    <div class="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
      <span>© 2026 Meridian. All rights reserved.</span>
      <div class="flex items-center gap-4">${socialRow()}<span class="flex gap-5"><a href="#">Privacy</a><a href="#">Terms</a></span></div>
    </div>
  </div>
</footer>`,
    },
  ],
}
