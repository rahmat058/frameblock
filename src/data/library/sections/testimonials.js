import { icon } from '@/lib/icons'
import { H2, LEAD, EYEBROW, avatarTag, imgTag } from '../shared.js'

const stars = `<div class="flex text-amber-400">${icon('star', 'h-4 w-4')}${icon('star', 'h-4 w-4')}${icon('star', 'h-4 w-4')}${icon('star', 'h-4 w-4')}${icon('star', 'h-4 w-4')}</div>`

const reviews = [
  { quote: 'We replaced a three-week agency sprint with one afternoon in the builder. The exported HTML was spotless.', name: 'Priya Sharma', role: 'Founder, Brightpath', seed: 'tm-priya' },
  { quote: 'The section library is genuinely useful — not filler. Our conversion rate jumped 32% after relaunching.', name: 'Marcus Webb', role: 'Head of Growth, Loop', seed: 'tm-marcus' },
  { quote: 'I am not a designer, but every page I publish looks like it was made by one. The presets do the heavy lifting.', name: 'Elena Rossi', role: 'Freelance consultant', seed: 'tm-elena' },
]

const reviewCard = (r) => `<figure class="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  ${stars}
  <blockquote class="mt-4 flex-1 text-sm leading-6 text-slate-700">“${r.quote}”</blockquote>
  <figcaption class="mt-5 flex items-center gap-3">
    ${avatarTag(r.seed, { cls: 'h-10 w-10 rounded-full object-cover' })}
    <div><div class="text-sm font-semibold text-slate-900">${r.name}</div><div class="text-xs text-slate-500">${r.role}</div></div>
  </figcaption>
</figure>`

export const testimonialsDef = {
  kind: 'block',
  id: 'testimonials',
  label: 'Testimonials',
  category: 'sections',
  icon: 'Quote',
  description: 'Social proof sections: quote grids, spotlights and ratings',
  variants: [
    {
      id: '3-card-grid',
      label: '3-Card Grid',
      icon: 'LayoutGrid',
      description: 'Three review cards in a row',
      tags: ['testimonials', 'reviews', 'cards'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">Testimonials</span>
      <h2 class="${H2} mt-4">Loved by teams of every size</h2>
      <p class="${LEAD} mt-4">Hear from makers who traded complicated workflows for a simpler canvas.</p>
    </div>
    <div class="mt-12 grid gap-6 md:grid-cols-3">
      ${reviews.map(reviewCard).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'spotlight-quote',
      label: 'Spotlight Quote',
      icon: 'Quote',
      description: 'Single large testimonial spotlight',
      tags: ['testimonials', 'spotlight', 'quote'],
      html: `<section class="bg-white py-20 sm:py-28">
  <div class="mx-auto w-full max-w-4xl px-4 text-center sm:px-6 lg:px-8">
    <span class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">${icon('quote', 'h-6 w-6')}</span>
    <blockquote class="mt-8 text-2xl font-medium leading-10 text-slate-900 sm:text-3xl sm:leading-[3rem]">“We rebuilt our entire marketing site in one afternoon. The canvas feels familiar instantly, and the exported HTML is cleaner than what our agency delivered.”</blockquote>
    <div class="mt-8 flex items-center justify-center gap-4">
      ${avatarTag('spotlight-sarah', { cls: 'h-12 w-12 rounded-full object-cover' })}
      <div class="text-left"><div class="text-sm font-semibold text-slate-900">Sarah Lindqvist</div><div class="text-sm text-slate-500">VP Marketing, Northwind</div></div>
    </div>
    <div class="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-bold uppercase tracking-widest text-slate-300">
      <span>Northwind</span><span>Loop</span><span>Brightpath</span><span>Kestrel</span>
    </div>
  </div>
</section>`,
    },
    {
      id: 'avatar-grid',
      label: 'Avatar Grid',
      icon: 'Users',
      description: 'Four compact reviews with avatars',
      tags: ['testimonials', 'compact', 'grid'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <span class="${EYEBROW}">Wall of love</span>
      <h2 class="${H2} mt-4">What our users are saying</h2>
    </div>
    <div class="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      ${[
        ['Amazing onboarding — I had a live page in ten minutes.', 'Tom Blake', 'Designer', 'av-1'],
        ['The variant picker is a lifesaver for client revisions.', 'Aisha Khan', 'Agency owner', 'av-2'],
        ['Clean markup means our developers actually say thank you.', 'Diego Silva', 'Product manager', 'av-3'],
        ['Fast, focused and genuinely pleasant to use every day.', 'Nora Jensen', 'Founder', 'av-4'],
      ].map(([quote, name, role, seed]) => `<div class="rounded-2xl bg-slate-50 p-5">
        ${stars}
        <p class="mt-3 text-sm leading-6 text-slate-700">“${quote}”</p>
        <div class="mt-4 flex items-center gap-2.5">${avatarTag(seed, { cls: 'h-8 w-8 rounded-full object-cover' })}<div><div class="text-xs font-semibold text-slate-900">${name}</div><div class="text-[11px] text-slate-500">${role}</div></div></div>
      </div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'large-quote',
      label: 'Large Quote',
      icon: 'Quote',
      description: 'Editorial serif testimonial panel',
      tags: ['testimonials', 'editorial', 'serif', 'quote'],
      html: `<section class="bg-slate-950 py-20 sm:py-28">
  <div class="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
    <div class="overflow-hidden rounded-3xl shadow-2xl lg:col-span-2">${imgTag('large-quote-photo', { w: 700, h: 800, cls: 'h-72 w-full object-cover lg:h-[380px]' })}</div>
    <div class="lg:col-span-3">
      <span class="text-indigo-400">${icon('quote', 'h-8 w-8')}</span>
      <blockquote class="mt-4 font-playfair text-3xl font-medium leading-tight text-white sm:text-4xl">“It feels like a design tool, not a form builder. Every section looks considered from the first drag.”</blockquote>
      <div class="mt-6 flex items-center gap-3">
        ${avatarTag('large-quote-avatar', { cls: 'h-10 w-10 rounded-full object-cover ring-2 ring-white/20' })}
        <div><div class="text-sm font-semibold text-white">Camille Laurent</div><div class="text-sm text-slate-400">Creative Director, Atelier 9</div></div>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'with-logos',
      label: 'With Logos',
      icon: 'Building2',
      description: 'Testimonial beside a client logo grid',
      tags: ['testimonials', 'logos', 'clients'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <span class="${EYEBROW}">Trusted partners</span>
        <h2 class="${H2} mt-4">Teams at modern companies build with us</h2>
        <figure class="mt-8 rounded-2xl bg-slate-50 p-6">
          ${stars}
          <blockquote class="mt-4 text-base italic leading-7 text-slate-700">“The fastest path from an idea to a polished page we have ever used. Our whole growth team is on it.”</blockquote>
          <figcaption class="mt-4 flex items-center gap-3">${avatarTag('logos-avatar', { cls: 'h-10 w-10 rounded-full object-cover' })}<div><div class="text-sm font-semibold text-slate-900">Yuki Tanaka</div><div class="text-xs text-slate-500">Product Lead, Kestrel Labs</div></div></figcaption>
        </figure>
      </div>
      <div class="grid grid-cols-2 gap-4 sm:grid-cols-3">
        ${['Northwind', 'Loop', 'Brightpath', 'Kestrel', 'Atlas', 'Vertex'].map((n) => `<div class="flex h-20 items-center justify-center rounded-xl border border-slate-200 bg-white text-sm font-bold uppercase tracking-widest text-slate-400">${n}</div>`).join('')}
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'rating-cards',
      label: 'Rating Cards',
      icon: 'Star',
      description: 'Review cards with outcome metrics',
      tags: ['testimonials', 'ratings', 'metrics'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="${EYEBROW}">Results</span>
      <h2 class="${H2} mt-4">Real teams, measurable outcomes</h2>
    </div>
    <div class="mt-12 grid gap-6 md:grid-cols-3">
      ${[
        ['+32%', 'conversion rate', '“Our new landing pages finally match the quality of our product.”', 'Lena Fischer', 'Growth, Loop', 'rc-1'],
        ['2 days', 'to launch', '“We went from brief to live site in a single sprint — including copy edits.”', 'Omar Haddad', 'Marketing, Atlas', 'rc-2'],
        ['4.9/5', 'customer rating', '“Every update makes the builder simpler without removing control.”', 'Grace Park', 'Founder, Studio Y', 'rc-3'],
      ].map(([metric, label, quote, name, role, seed]) => `<div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div class="text-3xl font-extrabold tracking-tight text-indigo-600">${metric}</div>
        <div class="text-xs font-semibold uppercase tracking-wider text-slate-400">${label}</div>
        <p class="mt-4 text-sm leading-6 text-slate-700">${quote}</p>
        <div class="mt-5 flex items-center gap-3">${avatarTag(seed, { cls: 'h-9 w-9 rounded-full object-cover' })}<div><div class="text-sm font-semibold text-slate-900">${name}</div><div class="text-xs text-slate-500">${role}</div></div></div>
      </div>`).join('')}
    </div>
  </div>
</section>`,
    },
  ],
}
