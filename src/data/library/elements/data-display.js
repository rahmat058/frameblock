import { icon } from '@/lib/icons'
import { avatarTag } from '../shared.js'

const category = 'data-display'

export const dataDisplayDef = {
  kind: 'block',
  id: 'data-display',
  label: 'Data Display',
  category,
  icon: 'Table',
  description: 'Tables, lists, badges, progress and metric displays',
  variants: [
    {
      id: 'list-group',
      label: 'List Group',
      icon: 'List',
      description: 'Bordered list with icons and badges',
      tags: ['data', 'list', 'group'],
      html: `<ul class="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
  <li class="flex items-center justify-between gap-4 px-4 py-3 text-sm">
    <span class="flex items-center gap-3 font-medium text-slate-700">${icon('mail', 'h-4 w-4 text-slate-400')} Email notifications</span>
    <span class="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">On</span>
  </li>
  <li class="flex items-center justify-between gap-4 px-4 py-3 text-sm">
    <span class="flex items-center gap-3 font-medium text-slate-700">${icon('shield-check', 'h-4 w-4 text-slate-400')} Two-factor auth</span>
    <span class="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">Enabled</span>
  </li>
  <li class="flex items-center justify-between gap-4 px-4 py-3 text-sm">
    <span class="flex items-center gap-3 font-medium text-slate-700">${icon('clock', 'h-4 w-4 text-slate-400')} Session timeout</span>
    <span class="text-xs font-medium text-slate-500">30 min</span>
  </li>
  <li class="flex items-center justify-between gap-4 px-4 py-3 text-sm">
    <span class="flex items-center gap-3 font-medium text-slate-700">${icon('users', 'h-4 w-4 text-slate-400')} Team seats</span>
    <span class="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">8 / 10</span>
  </li>
</ul>`,
    },
    {
      id: 'table-basic',
      label: 'Table Basic',
      icon: 'Table',
      description: 'Clean bordered data table',
      tags: ['data', 'table', 'grid'],
      html: `<div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
  <div class="overflow-x-auto">
    <table class="w-full text-left text-sm">
      <thead class="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
        <tr><th class="px-5 py-3 font-semibold">Name</th><th class="px-5 py-3 font-semibold">Role</th><th class="px-5 py-3 font-semibold">Status</th></tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        <tr><td class="px-5 py-3 font-medium text-slate-900">Jane Cooper</td><td class="px-5 py-3 text-slate-600">Admin</td><td class="px-5 py-3"><span class="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">Active</span></td></tr>
        <tr><td class="px-5 py-3 font-medium text-slate-900">Rafael Ortiz</td><td class="px-5 py-3 text-slate-600">Editor</td><td class="px-5 py-3"><span class="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">Pending</span></td></tr>
        <tr><td class="px-5 py-3 font-medium text-slate-900">Mina Patel</td><td class="px-5 py-3 text-slate-600">Viewer</td><td class="px-5 py-3"><span class="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">Inactive</span></td></tr>
      </tbody>
    </table>
  </div>
</div>`,
    },
    {
      id: 'table-striped',
      label: 'Table Striped',
      icon: 'Table',
      description: 'Alternating row shading',
      tags: ['data', 'table', 'striped'],
      html: `<div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
  <table class="w-full text-left text-sm">
    <thead class="bg-slate-900 text-xs uppercase tracking-wider text-slate-200">
      <tr><th class="px-5 py-3 font-semibold">Invoice</th><th class="px-5 py-3 font-semibold">Date</th><th class="px-5 py-3 font-semibold">Amount</th></tr>
    </thead>
    <tbody class="divide-y divide-slate-100">
      <tr><td class="px-5 py-3 font-medium text-slate-900">#INV-1042</td><td class="px-5 py-3 text-slate-600">Mar 04, 2026</td><td class="px-5 py-3 font-semibold text-slate-900">$249.00</td></tr>
      <tr class="bg-slate-50"><td class="px-5 py-3 font-medium text-slate-900">#INV-1038</td><td class="px-5 py-3 text-slate-600">Feb 21, 2026</td><td class="px-5 py-3 font-semibold text-slate-900">$249.00</td></tr>
      <tr><td class="px-5 py-3 font-medium text-slate-900">#INV-1031</td><td class="px-5 py-3 text-slate-600">Jan 30, 2026</td><td class="px-5 py-3 font-semibold text-slate-900">$89.00</td></tr>
      <tr class="bg-slate-50"><td class="px-5 py-3 font-medium text-slate-900">#INV-1024</td><td class="px-5 py-3 text-slate-600">Jan 08, 2026</td><td class="px-5 py-3 font-semibold text-slate-900">$89.00</td></tr>
    </tbody>
  </table>
</div>`,
    },
    {
      id: 'table-avatars',
      label: 'Table With Avatars',
      icon: 'Users',
      description: 'Team table with avatars and roles',
      tags: ['data', 'table', 'avatars', 'team'],
      html: `<div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
  <table class="w-full text-left text-sm">
    <thead class="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
      <tr><th class="px-5 py-3 font-semibold">Member</th><th class="px-5 py-3 font-semibold">Role</th><th class="px-5 py-3 font-semibold">Last active</th></tr>
    </thead>
    <tbody class="divide-y divide-slate-100">
      <tr><td class="px-5 py-3"><div class="flex items-center gap-3">${avatarTag('tbl-1', { cls: 'h-8 w-8 rounded-full object-cover' })}<span class="font-medium text-slate-900">Jane Cooper</span></div></td><td class="px-5 py-3 text-slate-600">Product designer</td><td class="px-5 py-3 text-slate-500">2 min ago</td></tr>
      <tr><td class="px-5 py-3"><div class="flex items-center gap-3">${avatarTag('tbl-2', { cls: 'h-8 w-8 rounded-full object-cover' })}<span class="font-medium text-slate-900">Rafael Ortiz</span></div></td><td class="px-5 py-3 text-slate-600">Frontend engineer</td><td class="px-5 py-3 text-slate-500">1 hour ago</td></tr>
      <tr><td class="px-5 py-3"><div class="flex items-center gap-3">${avatarTag('tbl-3', { cls: 'h-8 w-8 rounded-full object-cover' })}<span class="font-medium text-slate-900">Mina Patel</span></div></td><td class="px-5 py-3 text-slate-600">Growth lead</td><td class="px-5 py-3 text-slate-500">Yesterday</td></tr>
    </tbody>
  </table>
</div>`,
    },
    {
      id: 'definition-list',
      label: 'Definition List',
      icon: 'List',
      description: 'Key–value details grid',
      tags: ['data', 'list', 'details', 'definition'],
      html: `<p class="mb-4 text-sm text-slate-500">Summary of your current subscription and billing details.</p>
<dl class="grid gap-x-8 gap-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm sm:grid-cols-[max-content_1fr]">
  <dt class="font-medium text-slate-500">Plan</dt><dd class="font-medium text-slate-900">Pro Annual</dd>
  <dt class="font-medium text-slate-500">Billing email</dt><dd class="text-slate-700">billing@acme.co</dd>
  <dt class="font-medium text-slate-500">Next invoice</dt><dd class="text-slate-700">April 12, 2026 — $290.00</dd>
  <dt class="font-medium text-slate-500">Payment method</dt><dd class="flex items-center gap-2 text-slate-700">${icon('credit-card', 'h-4 w-4 text-slate-400')} Visa ending in 4242</dd>
</dl>`,
    },
    {
      id: 'badge-solid',
      label: 'Badge Solid',
      icon: 'Badge',
      description: 'Solid color badges',
      tags: ['data', 'badge', 'label', 'status'],
      html: `<div class="flex flex-wrap items-center gap-2">
  <span class="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white">${icon('sparkles', 'h-3.5 w-3.5')} New</span>
  <span class="inline-flex items-center rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white">Active</span>
  <span class="inline-flex items-center rounded-full bg-amber-500 px-2.5 py-1 text-xs font-semibold text-white">Pending</span>
  <span class="inline-flex items-center rounded-full bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white">Failed</span>
  <span class="inline-flex items-center rounded-full bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white">Beta</span>
</div>`,
    },
    {
      id: 'badge-soft',
      label: 'Badge Soft',
      icon: 'Badge',
      description: 'Soft pastel badges',
      tags: ['data', 'badge', 'label', 'status'],
      html: `<div class="flex flex-wrap items-center gap-2">
  <span class="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">${icon('sparkles', 'h-3.5 w-3.5')} Featured</span>
  <span class="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">In stock</span>
  <span class="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">Low stock</span>
  <span class="inline-flex items-center rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">Sold out</span>
  <span class="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">Draft</span>
</div>`,
    },
    {
      id: 'progress',
      label: 'Progress',
      icon: 'Gauge',
      description: 'Simple progress bar',
      tags: ['data', 'progress', 'bar'],
      html: `<div>
  <p class="mb-2 text-sm text-slate-600">Uploading assets…</p>
  <div class="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
    <div class="h-full w-3/4 rounded-full bg-indigo-600"></div>
  </div>
</div>`,
    },
    {
      id: 'progress-labeled',
      label: 'Progress Labeled',
      icon: 'Gauge',
      description: 'Progress bar with label and percent',
      tags: ['data', 'progress', 'bar', 'label'],
      html: `<div>
  <div class="flex items-center justify-between text-sm">
    <span class="font-medium text-slate-700">Storage used</span>
    <span class="font-semibold text-indigo-600">68%</span>
  </div>
  <div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
    <div class="h-full w-2/3 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"></div>
  </div>
  <p class="mt-2 text-xs text-slate-500">6.8 GB of 10 GB used · Upgrade for more space</p>
</div>`,
    },
    {
      id: 'spinner',
      label: 'Spinner',
      icon: 'RefreshCcw',
      description: 'Loading spinner states',
      tags: ['data', 'loading', 'spinner'],
      html: `<div class="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-sm">
  <span class="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-indigo-600"></span>
  <span>Loading your projects...</span>
</div>`,
    },
    {
      id: 'skeleton',
      label: 'Skeleton',
      icon: 'Square',
      description: 'Loading placeholder card',
      tags: ['data', 'loading', 'skeleton'],
      html: `<div class="animate-pulse rounded-2xl border border-slate-200 bg-white p-6">
  <div class="h-4 w-1/3 rounded bg-slate-200"></div>
  <div class="mt-3 h-3 w-full rounded bg-slate-100"></div>
  <div class="mt-2 h-3 w-5/6 rounded bg-slate-100"></div>
  <div class="mt-5 flex items-center gap-3">
    <div class="h-10 w-10 rounded-full bg-slate-200"></div>
    <div class="h-3 w-24 rounded bg-slate-100"></div>
  </div>
  <p class="mt-4 text-xs text-slate-400">Loading your latest activity…</p>
</div>`,
    },
    {
      id: 'stat-mini',
      label: 'Stat Mini',
      icon: 'ChartColumn',
      description: 'Row of three compact stats',
      tags: ['data', 'stats', 'metrics'],
      html: `<div class="grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-white py-5 shadow-sm">
  <div class="px-5 text-center"><p class="text-2xl font-bold text-slate-900">12.4k</p><p class="mt-1 text-xs font-medium text-slate-500">Visitors</p></div>
  <div class="px-5 text-center"><p class="text-2xl font-bold text-slate-900">3.2%</p><p class="mt-1 text-xs font-medium text-slate-500">Conversion</p></div>
  <div class="px-5 text-center"><p class="text-2xl font-bold text-slate-900">$18k</p><p class="mt-1 text-xs font-medium text-slate-500">Revenue</p></div>
</div>`,
    },
    {
      id: 'kpi-card',
      label: 'KPI Card',
      icon: 'ChartColumn',
      description: 'KPI card with mini bar chart',
      tags: ['data', 'kpi', 'metrics', 'chart'],
      html: `<div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  <div class="flex items-center justify-between">
    <div>
      <p class="text-sm font-medium text-slate-500">Active users</p>
      <p class="mt-1 text-3xl font-bold tracking-tight text-slate-900">4,382</p>
    </div>
    <span class="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">+8.2%</span>
  </div>
  <div class="mt-5 flex h-16 items-end gap-1.5">
    <div class="w-full rounded-t bg-indigo-100" style="height:35%"></div>
    <div class="w-full rounded-t bg-indigo-100" style="height:55%"></div>
    <div class="w-full rounded-t bg-indigo-200" style="height:45%"></div>
    <div class="w-full rounded-t bg-indigo-200" style="height:70%"></div>
    <div class="w-full rounded-t bg-indigo-300" style="height:60%"></div>
    <div class="w-full rounded-t bg-indigo-400" style="height:82%"></div>
    <div class="w-full rounded-t bg-indigo-600" style="height:100%"></div>
  </div>
  <p class="mt-3 text-xs text-slate-500">Last 7 days compared to previous period</p>
</div>`,
    },
    {
      id: 'rating-stars',
      label: 'Rating Stars',
      icon: 'Star',
      description: 'Star rating with score',
      tags: ['data', 'rating', 'review', 'stars'],
      html: `<div class="flex flex-wrap items-center gap-2">
  <div class="flex text-amber-400">
    ${icon('star', 'h-5 w-5')}${icon('star', 'h-5 w-5')}${icon('star', 'h-5 w-5')}${icon('star', 'h-5 w-5')}${icon('star-half', 'h-5 w-5')}
  </div>
  <span class="text-sm font-semibold text-slate-900">4.7</span>
  <span class="text-sm text-slate-500">· 98 reviews</span>
</div>`,
    },
  ],
}
