import { icon } from '@/lib/icons'
import { H2, LEAD, EYEBROW, BTN_PRIMARY, CONTAINER_MEDIUM } from '../shared.js'

const faqs = [
  ['Do I need coding experience to use the builder?', 'Not at all. Drag sections onto the canvas, double-click any text to edit it, then preview and export whenever you are ready. No code touches your workflow.'],
  ['Can I use my own domain?', 'Yes. Export the standalone HTML file and host it anywhere — your own server, a static host or your existing website.'],
  ['Are the exported pages responsive?', 'Every section is built with responsive Tailwind utilities and is tested across mobile, tablet and desktop viewports.'],
  ['Can I customise colors and fonts?', 'Use the properties panel to adjust typography, spacing, colors, radius, shadows and fonts. You can also type any Tailwind class yourself.'],
  ['What happens when I cancel my plan?', 'Your existing pages stay live until the end of the billing period. You can export your work at any time.'],
]

const item = ([q, a], i) => `<div data-accordion-item class="rounded-xl border border-slate-200 bg-white shadow-sm">
  <button type="button" data-accordion-trigger aria-expanded="${i === 0 ? 'true' : 'false'}" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900">
    <span>${q}</span>
    <span data-accordion-icon class="shrink-0 text-slate-500 transition-transform duration-300 ${i === 0 ? 'rotate-180' : ''}">${icon('chevron-down', 'h-4 w-4')}</span>
  </button>
  <div data-accordion-panel class="grid transition-[grid-template-rows] duration-300 ease-out" style="grid-template-rows: ${i === 0 ? '1fr' : '0fr'}"><div class="overflow-hidden"><div class="px-5 pb-4 text-sm leading-6 text-slate-600">${a}</div></div></div>
</div>`

export const faqDef = {
  kind: 'block',
  id: 'faq',
  label: 'FAQ',
  category: 'sections',
  icon: 'CircleHelp',
  description: 'Frequently asked questions in accordions and split layouts',
  variants: [
    {
      id: 'accordion',
      label: 'Accordion',
      icon: 'ChevronDown',
      description: 'Centered heading with a single-open accordion',
      tags: ['faq', 'accordion', 'interactive'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
    <div class="text-center">
      <span class="${EYEBROW}">FAQ</span>
      <h2 class="${H2} mt-4">Questions, answered</h2>
      <p class="${LEAD} mt-4">Everything you need to know before getting started.</p>
    </div>
    <div data-accordion data-accordion-single class="mt-10 space-y-3">
      ${faqs.map(item).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'two-column',
      label: 'Two-Column',
      icon: 'LayoutGrid',
      description: 'Heading on the left, accordion on the right',
      tags: ['faq', 'accordion', 'split', 'interactive'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid gap-10 lg:grid-cols-5">
      <div class="lg:col-span-2">
        <span class="${EYEBROW}">Support</span>
        <h2 class="${H2} mt-4">Answers to common questions</h2>
        <p class="${LEAD} mt-4">Still stuck? Our team is one message away.</p>
        <a href="mailto:hello@example.com" class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-500">${icon('mail', 'h-4 w-4')} hello@example.com</a>
      </div>
      <div data-accordion class="space-y-3 lg:col-span-3">
        ${faqs.map(item).join('')}
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'boxed',
      label: 'Boxed',
      icon: 'Square',
      description: 'Bordered FAQ cards with multi-open accordion',
      tags: ['faq', 'accordion', 'boxed', 'interactive'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Help center</span>
      <h2 class="${H2} mt-4">Frequently asked questions</h2>
    </div>
    <div data-accordion class="mt-10 space-y-3">
      ${faqs.slice(0, 4).map(item).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'with-cta',
      label: 'With CTA',
      icon: 'Megaphone',
      description: 'FAQ list above a help call-to-action card',
      tags: ['faq', 'cta', 'help'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
    <div class="text-center">
      <span class="${EYEBROW}">FAQ</span>
      <h2 class="${H2} mt-4">Got questions? We have answers</h2>
    </div>
    <div data-accordion data-accordion-single class="mt-10 space-y-3">
      ${faqs.slice(0, 4).map(item).join('')}
    </div>
    <div class="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-slate-900 px-6 py-6 text-center sm:flex-row sm:text-left">
      <div class="flex items-center gap-3">
        <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-indigo-300">${icon('headphones', 'h-5 w-5')}</span>
        <div><div class="text-sm font-semibold text-white">Still have a question?</div><div class="text-sm text-slate-400">Our support team replies within one business day.</div></div>
      </div>
      <a href="#" class="shrink-0 ${BTN_PRIMARY}">Contact support</a>
    </div>
  </div>
</section>`,
    },
    {
      id: 'contact-split',
      label: 'Contact Split',
      icon: 'Mail',
      description: 'FAQ accordion beside contact options',
      tags: ['faq', 'contact', 'split'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid gap-10 lg:grid-cols-5">
      <div data-accordion class="space-y-3 lg:col-span-3">
        ${faqs.slice(0, 4).map(item).join('')}
      </div>
      <div class="lg:col-span-2">
        <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 class="text-base font-semibold text-slate-900">Prefer to talk it through?</h3>
          <p class="mt-2 text-sm leading-6 text-slate-600">Pick the channel that suits you best — we are quick to reply.</p>
          <div class="mt-5 space-y-3">
            <a href="#" class="flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-sm text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50/50"><span class="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">${icon('message-circle', 'h-4 w-4')}</span> Live chat</a>
            <a href="mailto:hello@example.com" class="flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-sm text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50/50"><span class="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">${icon('mail', 'h-4 w-4')}</span> hello@example.com</a>
            <a href="tel:+15550142200" class="flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-sm text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50/50"><span class="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600">${icon('phone', 'h-4 w-4')}</span> +1 (555) 014-2200</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,
    },
  ],
}
