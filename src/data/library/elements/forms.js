import { icon } from '@/lib/icons'

const category = 'forms'

const inputCls =
  'mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
const labelCls = 'block text-sm font-medium text-slate-700'
const btnCls =
  'inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500'

export const formsDef = {
  kind: 'block',
  id: 'forms',
  label: 'Form',
  category,
  icon: 'TextCursorInput',
  description: 'Inputs, selects, checkboxes and complete forms',
  variants: [
    {
      id: 'text-input',
      label: 'Text Input',
      icon: 'TextCursorInput',
      description: 'Labeled text field',
      tags: ['form', 'input', 'field'],
      html: `<div>
  <label class="${labelCls}" for="fld-name">Full name</label>
  <input id="fld-name" type="text" placeholder="Jane Cooper" class="${inputCls}">
  <p class="mt-1.5 text-xs text-slate-500">We will use this name on your invoices.</p>
</div>`,
    },
    {
      id: 'email',
      label: 'Email',
      icon: 'Mail',
      description: 'Labeled email field',
      tags: ['form', 'email', 'input'],
      html: `<div>
  <label class="${labelCls}" for="fld-email">Email address</label>
  <input id="fld-email" type="email" placeholder="you@company.com" class="${inputCls}">
</div>`,
    },
    {
      id: 'textarea',
      label: 'Textarea',
      icon: 'FileText',
      description: 'Multi-line message box',
      tags: ['form', 'textarea', 'message'],
      html: `<div>
  <label class="${labelCls}" for="fld-message">How can we help?</label>
  <textarea id="fld-message" rows="4" placeholder="Tell us a little about your project..." class="${inputCls}"></textarea>
</div>`,
    },
    {
      id: 'select',
      label: 'Select',
      icon: 'ChevronDown',
      description: 'Dropdown select field',
      tags: ['form', 'select', 'dropdown'],
      html: `<div>
  <label class="${labelCls}" for="fld-topic">What is this about?</label>
  <div class="relative">
    <select id="fld-topic" class="${inputCls} appearance-none pr-10">
      <option>Choose a topic...</option>
      <option>Sales enquiry</option>
      <option>Technical support</option>
      <option>Partnership</option>
    </select>
    <span class="pointer-events-none absolute right-3 top-1/2 mt-0.5 -translate-y-1/2 text-slate-400">${icon('chevron-down', 'h-4 w-4')}</span>
  </div>
</div>`,
    },
    {
      id: 'checkbox',
      label: 'Checkbox',
      icon: 'Square',
      description: 'Checkbox with label and hint',
      tags: ['form', 'checkbox'],
      html: `<div class="flex items-start gap-3">
  <input id="fld-terms" type="checkbox" class="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500">
  <label for="fld-terms" class="text-sm text-slate-600">I agree to the <a href="#" class="font-medium text-indigo-600 underline underline-offset-2">Terms of Service</a> and <a href="#" class="font-medium text-indigo-600 underline underline-offset-2">Privacy Policy</a>.</label>
</div>`,
    },
    {
      id: 'radio-group',
      label: 'Radio Group',
      icon: 'CircleUser',
      description: 'Horizontal radio options',
      tags: ['form', 'radio', 'choice'],
      html: `<fieldset>
  <legend class="text-sm font-medium text-slate-700">Plan billing</legend>
  <div class="mt-2 flex flex-wrap gap-4">
    <label class="flex items-center gap-2 text-sm text-slate-600"><input type="radio" name="billing-demo" checked class="h-4 w-4 text-indigo-600 focus:ring-indigo-500"> Monthly</label>
    <label class="flex items-center gap-2 text-sm text-slate-600"><input type="radio" name="billing-demo" class="h-4 w-4 text-indigo-600 focus:ring-indigo-500"> Yearly <span class="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">Save 20%</span></label>
  </div>
</fieldset>`,
    },
    {
      id: 'switch',
      label: 'Switch',
      icon: 'SlidersHorizontal',
      description: 'Toggle switch row',
      tags: ['form', 'switch', 'toggle'],
      html: `<div class="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
  <div>
    <div class="text-sm font-medium text-slate-900">Email notifications</div>
    <div class="text-xs text-slate-500">Receive a weekly summary of activity.</div>
  </div>
  <button type="button" role="switch" aria-checked="true" class="relative h-6 w-11 shrink-0 rounded-full bg-indigo-600 transition">
    <span class="absolute right-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow"></span>
  </button>
</div>`,
    },
    {
      id: 'input-icon',
      label: 'Input w/ Icon',
      icon: 'Search',
      description: 'Input with leading icon',
      tags: ['form', 'input', 'icon', 'search'],
      html: `<div>
  <label class="${labelCls}" for="fld-search">Search docs</label>
  <div class="relative">
    <span class="pointer-events-none absolute left-3 top-1/2 mt-0.5 -translate-y-1/2 text-slate-400">${icon('search', 'h-4 w-4')}</span>
    <input id="fld-search" type="search" placeholder="Search articles..." class="${inputCls} pl-9">
  </div>
</div>`,
    },
    {
      id: 'input-group',
      label: 'Input Group',
      icon: 'Layers',
      description: 'Joined input with addon',
      tags: ['form', 'input', 'group', 'newsletter'],
      html: `<div>
  <label class="${labelCls}" for="fld-newsletter">Stay in the loop</label>
  <div class="mt-1.5 flex overflow-hidden rounded-lg border border-slate-300 bg-white shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200">
    <span class="flex items-center bg-slate-50 px-3 text-slate-400">${icon('mail', 'h-4 w-4')}</span>
    <input id="fld-newsletter" type="email" placeholder="you@company.com" class="w-full border-0 bg-transparent px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400">
    <button type="button" class="shrink-0 bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500">Subscribe</button>
  </div>
</div>`,
    },
    {
      id: 'form-card',
      label: 'Form Card',
      icon: 'FileText',
      description: 'Complete contact form in a card',
      tags: ['form', 'contact', 'complete'],
      html: `<form class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  <h3 class="text-lg font-semibold text-slate-900">Send us a message</h3>
  <p class="mt-1 text-sm text-slate-500">We usually reply within one business day.</p>
  <div class="mt-5 grid gap-4 sm:grid-cols-2">
    <div><label class="${labelCls}" for="fc-name">Name</label><input id="fc-name" type="text" placeholder="Jane Cooper" class="${inputCls}"></div>
    <div><label class="${labelCls}" for="fc-email">Email</label><input id="fc-email" type="email" placeholder="jane@company.com" class="${inputCls}"></div>
  </div>
  <div class="mt-4"><label class="${labelCls}" for="fc-msg">Message</label><textarea id="fc-msg" rows="4" placeholder="How can we help?" class="${inputCls}"></textarea></div>
  <button type="submit" class="mt-5 ${btnCls}">${icon('send', 'h-4 w-4')} Send message</button>
</form>`,
    },
    {
      id: 'form-split',
      label: 'Form Split',
      icon: 'Layers',
      description: 'Two-column form with sidebar info',
      tags: ['form', 'contact', 'split'],
      html: `<div class="grid gap-6 lg:grid-cols-5">
  <div class="lg:col-span-2 rounded-2xl bg-slate-900 p-6 text-white">
    <h3 class="text-lg font-semibold">Contact sales</h3>
    <p class="mt-2 text-sm leading-6 text-slate-300">Tell us about your team and we will tailor a demo just for you.</p>
    <div class="mt-6 space-y-3 text-sm text-slate-300">
      <div class="flex items-center gap-3">${icon('mail', 'h-4 w-4')} sales@example.com</div>
      <div class="flex items-center gap-3">${icon('phone', 'h-4 w-4')} +1 (555) 014-2200</div>
      <div class="flex items-center gap-3">${icon('clock', 'h-4 w-4')} Mon–Fri, 9am–6pm</div>
    </div>
  </div>
  <form class="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div class="grid gap-4 sm:grid-cols-2">
      <div><label class="${labelCls}" for="fs-first">First name</label><input id="fs-first" type="text" placeholder="Jane" class="${inputCls}"></div>
      <div><label class="${labelCls}" for="fs-last">Last name</label><input id="fs-last" type="text" placeholder="Cooper" class="${inputCls}"></div>
    </div>
    <div class="mt-4"><label class="${labelCls}" for="fs-email">Work email</label><input id="fs-email" type="email" placeholder="jane@company.com" class="${inputCls}"></div>
    <div class="mt-4"><label class="${labelCls}" for="fs-msg">What would you like to see?</label><textarea id="fs-msg" rows="3" placeholder="A tailored walkthrough of the builder..." class="${inputCls}"></textarea></div>
    <button type="submit" class="mt-5 ${btnCls}">Request demo</button>
  </form>
</div>`,
    },
    {
      id: 'newsletter-form',
      label: 'Newsletter Form',
      icon: 'Send',
      description: 'Centered inline signup form',
      tags: ['form', 'newsletter', 'signup'],
      html: `<form class="mx-auto max-w-xl text-center">
  <h3 class="text-xl font-semibold text-slate-900">Join 12,000+ subscribers</h3>
  <p class="mt-2 text-sm text-slate-600">Product updates and practical guides, once a month.</p>
  <div class="mt-5 flex flex-col gap-2 sm:flex-row">
    <input type="email" placeholder="you@company.com" class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm shadow-sm outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200">
    <button type="submit" class="${btnCls} shrink-0">Subscribe</button>
  </div>
  <p class="mt-3 text-xs text-slate-500">No spam. Unsubscribe any time.</p>
</form>`,
    },
  ],
}
