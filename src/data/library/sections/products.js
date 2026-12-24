import { icon } from '@/lib/icons'
import { H2, LEAD, EYEBROW, CHECK, ARROW, imgTag } from '../shared.js'

const product = {
  name: 'Aura Wireless Headphones', price: '$119.99', oldPrice: '$149.99',
  seed: 'product-aura', rating: '4.7', reviews: '98',
}

const productCard = (name, seed, cat, price, old) => `<div class="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
  <div class="bg-slate-50 p-5">${imgTag(seed, { w: 600, h: 500, cls: 'mx-auto h-44 w-full rounded-xl object-cover transition duration-300 group-hover:scale-105' })}</div>
  <div class="p-5">
    <span class="text-xs text-slate-500">${cat}</span>
    <h3 class="mt-1 text-sm font-semibold text-slate-900">${name}</h3>
    <div class="mt-2 flex items-baseline gap-2"><span class="text-base font-bold text-slate-900">${price}</span><span class="text-xs text-slate-400 line-through">${old}</span></div>
    <button type="button" class="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500">${icon('shopping-cart', 'h-4 w-4')} Add to cart</button>
  </div>
</div>`

export const productsDef = {
  kind: 'block',
  id: 'products',
  label: 'Products',
  category: 'sections',
  icon: 'ShoppingBag',
  description: 'Product detail, grids, lists and promo layouts',
  variants: [
    {
      id: 'single',
      label: 'Single Product',
      icon: 'Package',
      description: 'Product detail page with gallery and buy box',
      tags: ['products', 'ecommerce', 'detail', 'shop'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="grid items-start gap-10 lg:grid-cols-2">
      <div>
        <div class="overflow-hidden rounded-3xl bg-slate-50 p-6">${imgTag(product.seed, { w: 900, h: 900, cls: 'h-80 w-full rounded-2xl object-cover sm:h-96' })}</div>
        <div class="mt-4 grid grid-cols-4 gap-3">${['p1', 'p2', 'p3', 'p4'].map((s) => `<div class="overflow-hidden rounded-xl">${imgTag(`product-thumb-${s}`, { w: 300, h: 300, cls: 'h-20 w-full object-cover' })}</div>`).join('')}</div>
      </div>
      <div>
        <span class="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700">New arrival</span>
        <h1 class="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">${product.name}</h1>
        <div class="mt-3 flex items-center gap-2">
          <span class="flex text-amber-400">${icon('star', 'h-4 w-4')}${icon('star', 'h-4 w-4')}${icon('star', 'h-4 w-4')}${icon('star', 'h-4 w-4')}${icon('star-half', 'h-4 w-4')}</span>
          <span class="text-sm text-slate-500">${product.rating} · ${product.reviews} reviews</span>
        </div>
        <div class="mt-5 flex items-baseline gap-3">
          <span class="text-3xl font-bold text-slate-900">${product.price}</span>
          <span class="text-lg text-slate-400 line-through">${product.oldPrice}</span>
          <span class="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-600">Save 20%</span>
        </div>
        <p class="mt-4 leading-7 text-slate-600">Immersive high-fidelity sound with active noise cancelling, up to 40 hours of battery life and memory-foam cushions for all-day comfort.</p>
        <div class="mt-6 flex flex-wrap items-center gap-3">
          <div class="inline-flex items-center overflow-hidden rounded-lg border border-slate-200">
            <button type="button" class="px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">−</button>
            <span class="w-10 text-center text-sm font-semibold text-slate-900">1</span>
            <button type="button" class="px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">+</button>
          </div>
          <button type="button" class="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500">${icon('shopping-cart', 'h-4 w-4')} Add to cart</button>
          <button type="button" aria-label="Add to wishlist" class="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-rose-300 hover:text-rose-500">${icon('heart', 'h-4 w-4')}</button>
        </div>
        <div class="mt-7 grid gap-3 border-t border-slate-200 pt-6 text-sm text-slate-600 sm:grid-cols-3">
          <div class="flex items-center gap-2">${icon('truck', 'h-4 w-4 text-indigo-600')} Free shipping</div>
          <div class="flex items-center gap-2">${icon('shield-check', 'h-4 w-4 text-emerald-600')} 1-year warranty</div>
          <div class="flex items-center gap-2">${icon('refresh-ccw', 'h-4 w-4 text-sky-600')} 30-day returns</div>
        </div>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'grid',
      label: 'Product Grid',
      icon: 'LayoutGrid',
      description: 'Four product cards in a responsive grid',
      tags: ['products', 'grid', 'shop', 'ecommerce'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div class="max-w-2xl"><span class="${EYEBROW}">Shop</span><h2 class="${H2} mt-4">Featured products</h2></div>
      <a href="#" class="text-sm font-semibold text-indigo-600 hover:text-indigo-500">View all →</a>
    </div>
    <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      ${productCard('Smart Watch V2', 'product-watch', 'Wearables', '$99.99', '$129.99')}
      ${productCard('Wireless Charger', 'product-charger', 'Accessories', '$29.99', '$39.99')}
      ${productCard('Travel Backpack', 'product-backpack', 'Travel', '$59.99', '$79.99')}
      ${productCard('Mechanical Keyboard', 'product-keyboard', 'Office', '$89.99', '$109.99')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'list',
      label: 'Product List',
      icon: 'List',
      description: 'Vertical product rows with quick add',
      tags: ['products', 'list', 'shop'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl"><span class="${EYEBROW}">Catalogue</span><h2 class="${H2} mt-4">Browse the collection</h2></div>
    <div class="mt-10 space-y-4">
      ${[
        ['Aura Wireless Headphones', 'product-list-1', 'Audio', '$119.99', 'Immersive sound with adaptive noise cancelling.'],
        ['Smart Watch V2', 'product-list-2', 'Wearables', '$99.99', 'Health tracking, notifications and a week-long battery.'],
        ['Mechanical Keyboard', 'product-list-3', 'Office', '$89.99', 'Tactile switches with full RGB lighting.'],
      ].map(([name, seed, cat, price, desc]) => `<div class="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div class="overflow-hidden rounded-xl sm:w-44 sm:shrink-0">${imgTag(seed, { w: 500, h: 400, cls: 'h-36 w-full object-cover sm:h-28' })}</div>
        <div class="flex-1"><span class="text-xs text-slate-500">${cat}</span><h3 class="mt-1 text-lg font-semibold text-slate-900">${name}</h3><p class="mt-1 text-sm leading-6 text-slate-600">${desc}</p></div>
        <div class="text-left sm:text-right"><div class="text-xl font-bold text-slate-900">${price}</div><button type="button" class="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-500">${icon('shopping-cart', 'h-4 w-4')} Add</button></div>
      </div>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'category-tiles',
      label: 'Category Tiles',
      icon: 'LayoutGrid',
      description: 'Image-backed category navigation tiles',
      tags: ['products', 'categories', 'tiles', 'images'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl"><span class="${EYEBROW}">Browse</span><h2 class="${H2} mt-4">Shop by category</h2></div>
    <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      ${[['Audio', 'category-audio'], ['Wearables', 'category-wearables'], ['Office', 'category-office'], ['Travel', 'category-travel']].map(([label, seed]) => `<a href="#" class="group relative block h-60 overflow-hidden rounded-2xl">
        ${imgTag(seed, { w: 700, h: 700, cls: 'h-full w-full object-cover transition duration-300 group-hover:scale-105' })}
        <span class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></span>
        <span class="absolute inset-x-0 bottom-0 flex items-center justify-between p-5 text-white"><span class="text-lg font-semibold">${label}</span><span class="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition group-hover:bg-white group-hover:text-slate-900">${icon('arrow-right', 'h-4 w-4')}</span></span>
      </a>`).join('')}
    </div>
  </div>
</section>`,
    },
    {
      id: 'sale-banner',
      label: 'Sale Banner',
      icon: 'Percent',
      description: 'Promotional sale band with discount message',
      tags: ['products', 'sale', 'promo', 'banner'],
      html: `<section class="bg-white py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 sm:px-12">
      <div class="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-rose-500/25 blur-3xl"></div>
      <div class="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-indigo-500/25 blur-3xl"></div>
      <div class="relative grid items-center gap-8 lg:grid-cols-2">
        <div>
          <span class="inline-flex items-center gap-2 rounded-full bg-rose-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-rose-300">${icon('percent', 'h-3.5 w-3.5')} Limited time</span>
          <h2 class="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Mid-season sale — up to 40% off</h2>
          <p class="mt-3 text-slate-300">Refresh your desk and travel kit with our best-selling gear before stock runs out.</p>
          <div class="mt-6 flex flex-wrap gap-3">
            <span class="rounded-xl bg-white/10 px-4 py-2 text-center"><span class="block text-xl font-bold text-white">02</span><span class="text-[10px] uppercase tracking-wider text-slate-400">Days</span></span>
            <span class="rounded-xl bg-white/10 px-4 py-2 text-center"><span class="block text-xl font-bold text-white">14</span><span class="text-[10px] uppercase tracking-wider text-slate-400">Hrs</span></span>
            <span class="rounded-xl bg-white/10 px-4 py-2 text-center"><span class="block text-xl font-bold text-white">36</span><span class="text-[10px] uppercase tracking-wider text-slate-400">Min</span></span>
          </div>
          <a href="#" class="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">Shop the sale ${ARROW}</a>
        </div>
        <div class="overflow-hidden rounded-2xl">${imgTag('sale-banner', { w: 900, h: 600, cls: 'h-64 w-full object-cover' })}</div>
      </div>
    </div>
  </div>
</section>`,
    },
    {
      id: 'related',
      label: 'Related Products',
      icon: 'ShoppingCart',
      description: 'Row of recommended products',
      tags: ['products', 'related', 'recommendations', 'grid'],
      html: `<section class="bg-slate-50 py-16 sm:py-24">
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl"><span class="${EYEBROW}">You may also like</span><h2 class="${H2} mt-4">Pairs well with your pick</h2></div>
    <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      ${productCard('Wireless Charger', 'related-1', 'Accessories', '$29.99', '$39.99')}
      ${productCard('Travel Case', 'related-2', 'Accessories', '$24.99', '$29.99')}
      ${productCard('Desk Stand', 'related-3', 'Office', '$49.99', '$59.99')}
      ${productCard('USB-C Hub', 'related-4', 'Office', '$34.99', '$44.99')}
    </div>
  </div>
</section>`,
    },
  ],
}
