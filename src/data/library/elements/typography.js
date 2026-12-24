import { icon } from '@/lib/icons'

const category = 'typography'

const quote = icon('quote', 'h-6 w-6 text-indigo-500')

export const typographyDefs = [
  {
    kind: 'element', id: 'h1', label: 'Heading 1', category, icon: 'Heading1',
    description: 'Page title', tag: 'h1',
    defaultClasses: 'text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl',
    defaultContent: 'Build pages that convert',
  },
  {
    kind: 'element', id: 'h2', label: 'Heading 2', category, icon: 'Heading2',
    description: 'Section title', tag: 'h2',
    defaultClasses: 'text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl',
    defaultContent: 'Everything you need to launch',
  },
  {
    kind: 'element', id: 'h3', label: 'Heading 3', category, icon: 'Heading3',
    description: 'Sub-section title', tag: 'h3',
    defaultClasses: 'text-xl font-semibold text-slate-900',
    defaultContent: 'Fast by default',
  },
  {
    kind: 'element', id: 'h4', label: 'Heading 4', category, icon: 'Heading4',
    description: 'Card title', tag: 'h4',
    defaultClasses: 'text-lg font-semibold text-slate-900',
    defaultContent: 'Designed for teams',
  },
  {
    kind: 'element', id: 'h5', label: 'Heading 5', category, icon: 'Heading5',
    description: 'Small heading', tag: 'h5',
    defaultClasses: 'text-base font-semibold text-slate-900',
    defaultContent: 'Pricing that scales',
  },
  {
    kind: 'element', id: 'h6', label: 'Heading 6', category, icon: 'Heading6',
    description: 'Tiny heading', tag: 'h6',
    defaultClasses: 'text-sm font-semibold uppercase tracking-wide text-slate-900',
    defaultContent: 'Getting started',
  },
  {
    kind: 'element', id: 'display', label: 'Display Heading', category, icon: 'Type',
    description: 'Hero-sized headline', tag: 'h1',
    defaultClasses: 'text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl',
    defaultContent: 'Launch something remarkable',
  },
  {
    kind: 'element', id: 'lead', label: 'Lead', category, icon: 'Pilcrow',
    description: 'Larger introductory paragraph', tag: 'p',
    defaultClasses: 'text-lg leading-8 text-slate-600',
    defaultContent: 'A clear, confident introduction that sets the tone for your page and guides readers onward.',
  },
  {
    kind: 'element', id: 'paragraph', label: 'Paragraph', category, icon: 'Pilcrow',
    description: 'Body copy', tag: 'p',
    defaultClasses: 'leading-7 text-slate-600',
    defaultContent: 'Use this space to explain your product or service in a friendly, straightforward way. Keep it short and focused on what matters most.',
  },
  {
    kind: 'element', id: 'small-text', label: 'Small', category, icon: 'Pilcrow',
    description: 'Fine print', tag: 'p',
    defaultClasses: 'text-sm text-slate-500',
    defaultContent: 'Free 14-day trial. No credit card required.',
  },
  {
    kind: 'element', id: 'blockquote', label: 'Blockquote', category, icon: 'Quote',
    description: 'Classic quote with accent border', tag: 'blockquote',
    defaultClasses: 'border-l-4 border-indigo-500 pl-4 text-lg italic text-slate-700',
    defaultContent: 'The best way to predict the future is to invent it.',
  },
  {
    kind: 'element', id: 'blockquote-large', label: 'Blockquote Large', category, icon: 'Quote',
    description: 'Display quote with quotation mark', tag: 'blockquote',
    defaultClasses: 'rounded-2xl bg-slate-50 p-8 text-xl font-medium leading-8 text-slate-800',
    defaultContent: '“We rebuilt our landing pages in an afternoon — and conversions went up 32% the following week.”',
  },
  {
    kind: 'element', id: 'inline-code', label: 'Inline Code', category, icon: 'Code',
    description: 'Inline code snippet', tag: 'code',
    defaultClasses: 'rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-rose-600',
    defaultContent: 'npm run dev',
  },
  {
    kind: 'element', id: 'link', label: 'Link', category, icon: 'Link',
    description: 'Text link', tag: 'a',
    defaultClasses: 'font-medium text-indigo-600 underline underline-offset-4 transition hover:text-indigo-500',
    defaultContent: 'Learn more',
    attrs: { href: '#' },
  },
  {
    kind: 'element', id: 'eyebrow', label: 'Eyebrow', category, icon: 'Badge',
    description: 'Small uppercase label', tag: 'span',
    defaultClasses: 'inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700',
    defaultContent: 'New release',
  },
  {
    kind: 'element', id: 'muted-text', label: 'Text Muted', category, icon: 'Pilcrow',
    description: 'Secondary helper text', tag: 'p',
    defaultClasses: 'text-sm leading-6 text-slate-500',
    defaultContent: 'Trusted by more than 12,000 teams around the world.',
  },
  {
    kind: 'block',
    id: 'rich-text',
    label: 'Rich Text',
    category,
    icon: 'ListChecks',
    description: 'Lists and decorated text blocks',
    variants: [
      {
        id: 'check-list',
        label: 'Check List',
        icon: 'ListChecks',
        description: 'Feature list with check icons',
        tags: ['list', 'features', 'check'],
        html: `<ul class="space-y-3 text-slate-600">
  <li class="flex items-start gap-3"><span class="text-emerald-500">${icon('circle-check', 'h-5 w-5 shrink-0')}</span><span>Unlimited projects and collaborator seats</span></li>
  <li class="flex items-start gap-3"><span class="text-emerald-500">${icon('circle-check', 'h-5 w-5 shrink-0')}</span><span>Custom domains with automatic SSL</span></li>
  <li class="flex items-start gap-3"><span class="text-emerald-500">${icon('circle-check', 'h-5 w-5 shrink-0')}</span><span>Analytics dashboard and conversion tracking</span></li>
  <li class="flex items-start gap-3"><span class="text-emerald-500">${icon('circle-check', 'h-5 w-5 shrink-0')}</span><span>Priority support from real humans</span></li>
</ul>`,
      },
      {
        id: 'unordered-list',
        label: 'Unordered List',
        icon: 'List',
        description: 'Simple bulleted list',
        tags: ['list'],
        html: `<ul class="list-disc space-y-2 pl-5 text-slate-600">
  <li>Drag blocks onto the canvas to compose a page</li>
  <li>Edit text directly on the page with a double-click</li>
  <li>Preview and export clean, production-ready HTML</li>
</ul>`,
      },
      {
        id: 'divider-text',
        label: 'Divider Text',
        icon: 'Minus',
        description: 'Label centered between rules',
        tags: ['divider', 'separator'],
        html: `<div class="flex items-center gap-4 text-sm font-medium text-slate-400">
  <span class="h-px flex-1 bg-slate-200"></span>
  <span>or continue with</span>
  <span class="h-px flex-1 bg-slate-200"></span>
</div>`,
      },
      {
        id: 'large-quote',
        label: 'Decorated Quote',
        icon: 'Quote',
        description: 'Quote with icon and attribution',
        tags: ['quote', 'testimonial'],
        html: `<figure class="rounded-2xl bg-slate-50 p-8">
  ${quote}
  <blockquote class="mt-4 text-xl font-medium leading-8 text-slate-800">“The best builder we have used — simple enough for marketing, powerful enough for engineers.”</blockquote>
  <figcaption class="mt-4 text-sm font-semibold text-slate-500">— Mia Chen, Head of Growth at Northwind</figcaption>
</figure>`,
      },
    ],
  },
]
