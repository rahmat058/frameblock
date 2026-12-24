import { icon } from '@/lib/icons'
import { BTN_PRIMARY, BTN_SECONDARY, H2, LEAD, EYEBROW, CHECK, ARROW } from '../shared.js'

const check = icon('check', 'h-4 w-4 shrink-0 text-emerald-500')
const minus = icon('minus', 'h-4 w-4 shrink-0 text-slate-300')

const plans3 = [
  { name: 'Starter', price: '$19', desc: 'For personal projects', features: ['3 published pages', 'Basic analytics', 'Community support', 'Custom domain'], cta: 'Start free', highlight: false },
  { name: 'Pro', price: '$49', desc: 'For growing teams', features: ['Unlimited pages', 'Advanced analytics', 'Priority support', 'Team collaboration', 'Custom domains'], cta: 'Choose Pro', highlight: true },
  { name: 'Business', price: '$99', desc: 'For larger organisations', features: ['Everything in Pro', 'SSO & audit logs', 'Dedicated manager', 'Custom onboarding'], cta: 'Contact sales', highlight: false },
]

const planCard = (p) => `<div class="${p.highlight ? 'relative rounded-3xl border-2 border-indigo-600 bg-white p-7 shadow-xl' : 'rounded-3xl border border-slate-200 bg-white p-7 shadow-sm'}">
  ${p.highlight ? `<span class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">Most popular</span>` : ''}
  <h3 class="text-base font-semibold text-slate-900">${p.name}</h3>
  <p class="mt-1 text-sm text-slate-500">${p.desc}</p>
  <div class="mt-5 flex items-baseline gap-1"><span class="text-4xl font-bold tracking-tight text-slate-900">${p.price}</span><span class="text-sm text-slate-500">/month</span></div>
  <ul class="mt-6 space-y-2.5 text-sm text-slate-600">
    ${p.features.map((f) => `<li class="flex items-start gap-2">${check}<span>${f}</span></li>`).join('')}
  </ul>
  <button type="button" class="mt-7 w-full ${p.highlight ? BTN_PRIMARY : BTN_SECONDARY}">${p.cta}</button>
</div>`

const billingPlan = (p) => `<div class="${p.highlight ? 'relative rounded-3xl border-2 border-indigo-600 bg-white p-7 shadow-xl' : 'rounded-3xl border border-slate-200 bg-white p-7 shadow-sm'}">
  ${p.highlight ? `<span class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">Most popular</span>` : ''}
  <h3 class="text-base font-semibold text-slate-900">${p.name}</h3>
  <p class="mt-1 text-sm text-slate-500">${p.desc}</p>
  <div class="mt-5 flex items-baseline gap-1">
    <span data-price-monthly class="text-4xl font-bold tracking-tight text-slate-900">${p.monthly}</span>
    <span data-price-yearly class="hidden text-4xl font-bold tracking-tight text-slate-900">${p.yearly}</span>
    <span class="text-sm text-slate-500">/month</span>
  </div>
  <p class="mt-1 text-xs text-slate-500">Billed <span data-price-monthly>monthly</span><span data-price-yearly class="hidden">yearly — save 20%</span></p>
  <ul class="mt-6 space-y-2.5 text-sm text-slate-600">
    ${p.features.map((f) => `<li class="flex items-start gap-2">${check}<span>${f}</span></li>`).join('')}
  </ul>
  <button type="button" class="mt-7 w-full ${p.highlight ? BTN_PRIMARY : BTN_SECONDARY}">${p.cta}</button>
</div>`

const comparison = [
  ['Published pages', '3', 'Unlimited', 'Unlimited'],
  ['Custom domain', true, true, true],
  ['Team seats', '1', '5', 'Unlimited'],
  ['Analytics', false, true, true],
  ['Priority support', false, true, true],
  ['SSO & audit log', false, false, true],
  ['Custom onboarding', false, false, true],
]

const cell = (v) =>
  v === true ? `<span class="inline-flex text-emerald-500">${icon('circle-check', 'h-5 w-5')}</span>` : v === false ? minus : `<span class="text-sm text-slate-700">${v}</span>`

export const pricingDef = {
  kind: 'block',
  id: 'pricing',
  label: 'Pricing',
  category: 'sections',
  icon: 'BadgeDollarSign',
  description: 'Pricing tables, billing toggles and comparison grids',
  variants: [
    {
      id: '3-tier-cards',
      label: '3-Tier Cards',
      icon: 'BadgeDollarSign',
      description: 'Three plans with a highlighted middle tier',
      tags: ['pricing', 'plans', 'cards'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">Pricing</span>
      <h2 class="${H2} mt-4">Simple pricing that grows with you</h2>
      <p class="${LEAD} mt-4">Start free, upgrade when you are ready. Every plan includes unlimited drafts.</p>
    </div>
    <div class="mt-14 grid gap-6 lg:grid-cols-3">
      ${plans3.map(planCard).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: '2-tier',
      label: '2-Tier',
      icon: 'BadgeDollarSign',
      description: 'Two focused plans side by side',
      tags: ['pricing', 'plans', 'simple'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">Plans</span>
      <h2 class="${H2} mt-4">Pick the plan that fits your work</h2>
    </div>
    <div class="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
      <div class="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
        <h3 class="text-base font-semibold text-slate-900">Free</h3>
        <p class="mt-1 text-sm text-slate-500">Everything you need to try the builder</p>
        <div class="mt-5 text-4xl font-bold text-slate-900">$0<span class="text-sm font-medium text-slate-500"> /forever</span></div>
        <ul class="mt-6 space-y-2.5 text-sm text-slate-600">
          <li class="flex items-start gap-2">${check}<span>1 published page</span></li>
          <li class="flex items-start gap-2">${check}<span>All section demos</span></li>
          <li class="flex items-start gap-2">${check}<span>HTML export</span></li>
          <li class="flex items-start gap-2">${check}<span>Community support</span></li>
        </ul>
        <button type="button" class="mt-7 w-full ${BTN_SECONDARY}">Start for free</button>
      </div>
      <div class="rounded-3xl bg-slate-900 p-7 text-white shadow-xl">
        <div class="flex items-center justify-between"><h3 class="text-base font-semibold">Pro</h3><span class="rounded-full bg-indigo-500/20 px-2.5 py-1 text-xs font-semibold text-indigo-300">Best value</span></div>
        <p class="mt-1 text-sm text-slate-400">For professionals shipping often</p>
        <div class="mt-5 text-4xl font-bold">$29<span class="text-sm font-medium text-slate-400"> /month</span></div>
        <ul class="mt-6 space-y-2.5 text-sm text-slate-300">
          <li class="flex items-start gap-2">${check}<span>Unlimited pages</span></li>
          <li class="flex items-start gap-2">${check}<span>Custom domains & SSL</span></li>
          <li class="flex items-start gap-2">${check}<span>Variant switching & fonts</span></li>
          <li class="flex items-start gap-2">${check}<span>Priority email support</span></li>
        </ul>
        <button type="button" class="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">Upgrade to Pro ${ARROW}</button>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: '4-tier',
      label: '4-Tier',
      icon: 'LayoutGrid',
      description: 'Four compact plan cards',
      tags: ['pricing', 'plans', 'compact'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">Flexible plans</span>
      <h2 class="${H2} mt-4">A plan for every stage</h2>
    </div>
    <div class="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      ${[
        ['Free', '$0', ['1 page', 'Core blocks', 'HTML export', 'Community help']],
        ['Starter', '$12', ['5 pages', 'Custom fonts', 'Remove badge', 'Email support']],
        ['Pro', '$29', ['Unlimited pages', 'Custom domains', 'Variant switching', 'Priority support']],
        ['Scale', '$79', ['Everything in Pro', '10 team seats', 'SSO & audit logs', 'Success manager']],
      ].map(([name, price, feats], i) => `<div class="${i === 2 ? 'rounded-2xl border-2 border-indigo-600 bg-white p-6 shadow-lg' : 'rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'}">
        <h3 class="text-sm font-semibold text-slate-900">${name}</h3>
        <div class="mt-3 text-3xl font-bold text-slate-900">${price}<span class="text-sm font-medium text-slate-500">/mo</span></div>
        <ul class="mt-4 space-y-2 text-xs text-slate-600">${feats.map((f) => `<li class="flex items-start gap-1.5">${check}<span>${f}</span></li>`).join('')}</ul>
        <button type="button" class="mt-5 w-full ${i === 2 ? BTN_PRIMARY : BTN_SECONDARY} py-2 text-xs">Choose ${name}</button>
      </div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'billing-toggle',
      label: 'Billing Toggle',
      icon: 'SlidersHorizontal',
      description: 'Interactive monthly / yearly pricing switch',
      tags: ['pricing', 'toggle', 'interactive', 'billing'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div data-billing class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">Pricing</span>
      <h2 class="${H2} mt-4">Save 20% with yearly billing</h2>
      <p class="${LEAD} mt-4">Switch below to compare monthly and yearly prices.</p>
      <div class="mt-6 flex items-center justify-center gap-3">
        <span class="text-sm font-medium text-slate-700">Monthly</span>
        <button type="button" role="switch" aria-checked="false" data-billing-toggle aria-label="Toggle yearly billing" class="relative inline-flex h-6 w-11 items-center rounded-full bg-slate-300 transition aria-checked:bg-indigo-600">
          <span data-billing-knob class="inline-block h-5 w-5 translate-x-0.5 rounded-full bg-white shadow transition-transform"></span>
        </button>
        <span class="text-sm font-medium text-slate-700">Yearly <span class="font-semibold text-emerald-600">−20%</span></span>
      </div>
    </div>
    <div class="mt-12 grid gap-6 lg:grid-cols-3">
      ${[
        { name: 'Starter', desc: 'For personal projects', monthly: '$19', yearly: '$15', features: ['3 published pages', 'Basic analytics', 'Community support', 'Custom domain'], cta: 'Start free', highlight: false },
        { name: 'Pro', desc: 'For growing teams', monthly: '$49', yearly: '$39', features: ['Unlimited pages', 'Advanced analytics', 'Priority support', 'Team collaboration', 'Custom domains'], cta: 'Choose Pro', highlight: true },
        { name: 'Business', desc: 'For larger organisations', monthly: '$99', yearly: '$79', features: ['Everything in Pro', 'SSO & audit logs', 'Dedicated manager', 'Custom onboarding'], cta: 'Contact sales', highlight: false },
      ].map(billingPlan).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'comparison-table',
      label: 'Comparison Table',
      icon: 'Table',
      description: 'Feature-by-feature plan comparison',
      tags: ['pricing', 'table', 'compare'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">Compare</span>
      <h2 class="${H2} mt-4">Find the right plan for your team</h2>
    </div>
    <div class="mt-12 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
      <table class="w-full min-w-[560px] text-left text-sm">
        <thead class="bg-slate-50 text-slate-600">
          <tr>
            <th class="px-6 py-4 font-semibold">Features</th>
            <th class="px-6 py-4 text-center font-semibold">Starter <span class="block text-xs font-normal text-slate-400">$19/mo</span></th>
            <th class="bg-indigo-50 px-6 py-4 text-center font-semibold text-indigo-700">Pro <span class="block text-xs font-normal text-indigo-400">$49/mo</span></th>
            <th class="px-6 py-4 text-center font-semibold">Business <span class="block text-xs font-normal text-slate-400">$99/mo</span></th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          ${comparison.map(([label, a, b, c]) => `<tr>
            <td class="px-6 py-3.5 font-medium text-slate-700">${label}</td>
            <td class="px-6 py-3.5 text-center">${cell(a)}</td>
            <td class="bg-indigo-50/60 px-6 py-3.5 text-center">${cell(b)}</td>
            <td class="px-6 py-3.5 text-center">${cell(c)}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="mt-8 text-center"><a href="#" class="${BTN_PRIMARY}">Start free trial ${ARROW}</a></div>
  </div>
</section>`,
    },
    {
      id: 'minimal',
      label: 'Minimal',
      icon: 'Minus',
      description: 'Type-led pricing without heavy cards',
      tags: ['pricing', 'minimal', 'typography'],
      html: `<section class="bg-white py-20 sm:py-28">
  <div class="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Pricing</span>
      <h2 class="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">One price. No surprises.</h2>
      <p class="mt-4 text-lg leading-8 text-slate-600">Everything in the builder, for one flat monthly fee.</p>
    </div>
    <div class="mt-12 grid gap-10 border-t border-slate-200 pt-10 sm:grid-cols-2">
      <div>
        <div class="flex items-baseline gap-2"><span class="text-5xl font-bold tracking-tight text-slate-900">$29</span><span class="text-slate-500">/month</span></div>
        <p class="mt-3 max-w-sm text-slate-600">For freelancers and small teams shipping pages regularly.</p>
        <ul class="mt-6 space-y-2 text-sm text-slate-600">
          <li class="flex items-center gap-2">${CHECK} Unlimited pages</li>
          <li class="flex items-center gap-2">${CHECK} Custom domains</li>
          <li class="flex items-center gap-2">${CHECK} All fonts and variants</li>
        </ul>
        <button type="button" class="mt-7 ${BTN_PRIMARY}">Get started ${ARROW}</button>
      </div>
      <div>
        <div class="flex items-baseline gap-2"><span class="text-5xl font-bold tracking-tight text-slate-900">$79</span><span class="text-slate-500">/month</span></div>
        <p class="mt-3 max-w-sm text-slate-600">For growing companies that need governance and support.</p>
        <ul class="mt-6 space-y-2 text-sm text-slate-600">
          <li class="flex items-center gap-2">${CHECK} Everything in Standard</li>
          <li class="flex items-center gap-2">${CHECK} 10 team seats</li>
          <li class="flex items-center gap-2">${CHECK} SSO and audit logs</li>
        </ul>
        <button type="button" class="mt-7 ${BTN_SECONDARY}">Talk to sales</button>
      </div>
    </div>
  </div>
</section>`,
    },
  ],
}
