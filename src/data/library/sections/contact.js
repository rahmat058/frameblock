import { icon } from '@/lib/icons'
import { H2, LEAD, EYEBROW, BTN_PRIMARY } from '../shared.js'

const inputCls =
  'mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
const labelCls = 'block text-sm font-medium text-slate-700'

const contactForm = `<form class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  <div class="grid gap-4 sm:grid-cols-2">
    <div><label class="${labelCls}" for="ct-name">Name</label><input id="ct-name" type="text" placeholder="Jane Cooper" class="${inputCls}"></div>
    <div><label class="${labelCls}" for="ct-email">Email</label><input id="ct-email" type="email" placeholder="jane@company.com" class="${inputCls}"></div>
  </div>
  <div class="mt-4"><label class="${labelCls}" for="ct-subject">Subject</label>
    <div class="relative">
      <select id="ct-subject" class="${inputCls} appearance-none pr-10"><option>General enquiry</option><option>Sales</option><option>Support</option></select>
      <span class="pointer-events-none absolute right-3 top-1/2 mt-0.5 -translate-y-1/2 text-slate-400">${icon('chevron-down', 'h-4 w-4')}</span>
    </div>
  </div>
  <div class="mt-4"><label class="${labelCls}" for="ct-message">Message</label><textarea id="ct-message" rows="4" placeholder="How can we help?" class="${inputCls}"></textarea></div>
  <button type="submit" class="mt-5 ${BTN_PRIMARY}">${icon('send', 'h-4 w-4')} Send message</button>
</form>`

const infoRow = (ic, label, value) => `<div class="flex items-center gap-3">
  <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">${icon(ic, 'h-5 w-5')}</span>
  <div><div class="text-xs text-slate-500">${label}</div><div class="text-sm font-medium text-slate-900">${value}</div></div>
</div>`

const mapPanel = `<div class="relative flex h-full min-h-[320px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-sky-100 via-slate-100 to-emerald-100">
  <div class="absolute left-6 top-10 h-px w-1/2 rotate-6 bg-slate-300"></div>
  <div class="absolute bottom-12 right-8 h-px w-2/5 -rotate-12 bg-slate-300"></div>
  <div class="relative flex flex-col items-center gap-2">
    <span class="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg">${icon('map-pin', 'h-5 w-5')}</span>
    <span class="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">121 Market Street, San Francisco</span>
  </div>
</div>`

export const contactDef = {
  kind: 'block',
  id: 'contact',
  label: 'Contact',
  category: 'sections',
  icon: 'Mail',
  description: 'Contact forms, location panels and support sections',
  variants: [
    {
      id: 'split-map-form',
      label: 'Split Map + Form',
      icon: 'MapPin',
      description: 'Location panel beside a contact form',
      tags: ['contact', 'form', 'map', 'split'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid gap-8 lg:grid-cols-2">
      ${mapPanel}
      <div>
        <span class="${EYEBROW}">Get in touch</span>
        <h2 class="${H2} mt-4">Visit us or drop a line</h2>
        <p class="mt-3 text-slate-600">Our studio is open Monday to Friday. Prefer writing? Use the form and we will reply within a day.</p>
        <div class="mt-6">${contactForm}</div>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'simple-form',
      label: 'Simple Form',
      icon: 'FileText',
      description: 'Centered heading with a clean form card',
      tags: ['contact', 'form', 'simple'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-2xl px-4 sm:px-6 lg:px-8">
    <div class="text-center">
      <span class="${EYEBROW}">Contact</span>
      <h2 class="${H2} mt-4">Let's talk about your project</h2>
      <p class="${LEAD} mt-4">Tell us a little about what you need and we will get back to you shortly.</p>
    </div>
    <div class="mt-10">${contactForm}</div>
  </div>
</section>`,
    },
    {
      id: 'centered-card',
      label: 'Centered Card',
      icon: 'Square',
      description: 'Narrow contact card with info row',
      tags: ['contact', 'card', 'centered'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-xl px-4 text-center sm:px-6 lg:px-8">
    <span class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">${icon('mail', 'h-6 w-6')}</span>
    <h2 class="${H2} mt-4">We would love to hear from you</h2>
    <p class="mt-3 text-slate-600">Send a message and our team will reply within one business day.</p>
    <div class="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-left">
      <div class="grid gap-4 sm:grid-cols-2">
        <div><label class="${labelCls}" for="cc-name">Name</label><input id="cc-name" type="text" placeholder="Jane Cooper" class="${inputCls}"></div>
        <div><label class="${labelCls}" for="cc-email">Email</label><input id="cc-email" type="email" placeholder="jane@company.com" class="${inputCls}"></div>
      </div>
      <div class="mt-4"><label class="${labelCls}" for="cc-msg">Message</label><textarea id="cc-msg" rows="4" placeholder="How can we help?" class="${inputCls}"></textarea></div>
      <button type="submit" class="mt-5 w-full ${BTN_PRIMARY}">Send message ${icon('arrow-right', 'h-4 w-4')}</button>
    </div>
    <div class="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-slate-600">
      <span class="inline-flex items-center gap-2">${icon('mail', 'h-4 w-4 text-indigo-600')} hello@example.com</span>
      <span class="inline-flex items-center gap-2">${icon('phone', 'h-4 w-4 text-indigo-600')} +1 (555) 014-2200</span>
    </div>
  </div>
</section>`,
    },
    {
      id: 'info-cards-form',
      label: 'Info Cards + Form',
      icon: 'Layers',
      description: 'Contact channel cards above a wide form',
      tags: ['contact', 'cards', 'form'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">Support</span>
      <h2 class="${H2} mt-4">Choose your favourite way to reach us</h2>
    </div>
    <div class="mt-10 grid gap-5 sm:grid-cols-3">
      ${[
        ['mail', 'Email us', 'hello@example.com', 'Replies within one business day'],
        ['phone', 'Call us', '+1 (555) 014-2200', 'Mon–Fri, 9am–6pm'],
        ['message-circle', 'Live chat', 'Start a conversation', 'Average wait under 2 minutes'],
      ].map(([ic, title, value, note]) => `<div class="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <span class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">${icon(ic, 'h-6 w-6')}</span>
        <h3 class="mt-4 text-base font-semibold text-slate-900">${title}</h3>
        <p class="mt-1 text-sm font-medium text-indigo-600">${value}</p>
        <p class="mt-1 text-xs text-slate-500">${note}</p>
      </div>`).join('')}
    </div>
    <div class="mx-auto mt-8 max-w-3xl">${contactForm}</div>
  </div>
</section>`,
    },
    {
      id: 'dark',
      label: 'Dark',
      icon: 'Moon',
      description: 'Dark contact band with white form card',
      tags: ['contact', 'dark', 'form'],
      html: `<section class="bg-slate-950 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid gap-10 lg:grid-cols-2 lg:items-start">
      <div>
        <span class="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">${icon('headphones', 'h-3.5 w-3.5')} Support</span>
        <h2 class="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">We are here whenever you need us</h2>
        <p class="mt-4 text-lg leading-8 text-slate-400">Questions about plans, exports or custom setups? Our team answers every message personally.</p>
        <div class="mt-8 space-y-4">
          ${infoRow('mail', 'Email', 'hello@example.com')}
          ${infoRow('phone', 'Phone', '+1 (555) 014-2200')}
          ${infoRow('clock', 'Hours', 'Mon–Fri · 9am–6pm PT')}
          ${infoRow('map-pin', 'Studio', '121 Market Street, San Francisco')}
        </div>
      </div>
      ${contactForm}
    </div>
  </div>
</section>`,
    },
  ],
}
