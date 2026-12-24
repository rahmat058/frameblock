import { icon } from '@/lib/icons'
import { avatarTag, imgTag } from '../shared.js'

const category = 'media'

export const imageElementDef = {
  kind: 'element',
  id: 'image',
  label: 'Image',
  category,
  icon: 'Image',
  description: 'Responsive image with editable source, alt text and classes',
  tags: ['media', 'image', 'photo'],
  tag: 'img',
  defaultClasses: 'w-full rounded-2xl object-cover',
  attrs: {
    src: 'https://picsum.photos/seed/element-image/1200/700',
    alt: 'Demo image',
  },
  isSelfClosing: true,
}

export const mediaDef = {
  kind: 'block',
  id: 'media',
  label: 'Media',
  category,
  icon: 'Image',
  description: 'Images, avatars, video embeds and media overlays',
  variants: [
    {
      id: 'image',
      label: 'Image',
      icon: 'Image',
      description: 'Rounded responsive image',
      tags: ['media', 'image', 'photo'],
      html: `<figure class="overflow-hidden rounded-2xl shadow-sm">
  ${imgTag('media-image', { w: 1200, h: 700, cls: 'h-64 w-full object-cover' })}
  <figcaption class="bg-white px-4 py-3 text-xs text-slate-500">Photo by Lightfield Studio</figcaption>
</figure>`,
    },
    {
      id: 'figure',
      label: 'Figure',
      icon: 'Camera',
      description: 'Centered image with caption',
      tags: ['media', 'figure', 'caption'],
      html: `<figure class="mx-auto max-w-lg text-center">
  <div class="overflow-hidden rounded-2xl">${imgTag('media-figure', { w: 900, h: 600, cls: 'h-56 w-full object-cover' })}</div>
  <figcaption class="mt-3 text-sm text-slate-500">Our studio in Copenhagen, where every template is crafted.</figcaption>
</figure>`,
    },
    {
      id: 'video-embed',
      label: 'Video Embed',
      icon: 'Play',
      description: 'Responsive 16:9 video embed',
      tags: ['media', 'video', 'youtube', 'embed'],
      html: `<div class="overflow-hidden rounded-2xl shadow-sm">
  <div class="aspect-video">
    <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Product demo video" class="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
  </div>
</div>
<p class="mt-3 text-sm text-slate-500">Watch the two-minute walkthrough of the new canvas.</p>`,
    },
    {
      id: 'avatar',
      label: 'Avatar',
      icon: 'CircleUser',
      description: 'Single avatar with online status',
      tags: ['media', 'avatar', 'user'],
      html: `<div class="flex items-center gap-3">
  <div class="relative">
    ${avatarTag('media-avatar', { cls: 'h-12 w-12 rounded-full object-cover ring-2 ring-white' })}
    <span class="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500"></span>
  </div>
  <div>
    <div class="text-sm font-semibold text-slate-900">Jordan Lee</div>
    <div class="text-xs text-slate-500">Online · Product designer</div>
  </div>
</div>`,
    },
    {
      id: 'avatar-group',
      label: 'Avatar Group',
      icon: 'Users',
      description: 'Overlapping avatar stack',
      tags: ['media', 'avatars', 'team'],
      html: `<div class="flex items-center gap-3">
  <div class="flex -space-x-2">
    ${avatarTag('group-1', { cls: 'h-9 w-9 rounded-full object-cover ring-2 ring-white' })}
    ${avatarTag('group-2', { cls: 'h-9 w-9 rounded-full object-cover ring-2 ring-white' })}
    ${avatarTag('group-3', { cls: 'h-9 w-9 rounded-full object-cover ring-2 ring-white' })}
    ${avatarTag('group-4', { cls: 'h-9 w-9 rounded-full object-cover ring-2 ring-white' })}
  </div>
  <span class="text-sm text-slate-600">Joined by 2,400+ makers this month</span>
</div>`,
    },
    {
      id: 'image-overlay',
      label: 'Image Overlay',
      icon: 'Image',
      description: 'Image with caption overlay',
      tags: ['media', 'image', 'overlay', 'hero'],
      html: `<div class="relative overflow-hidden rounded-2xl">
  ${imgTag('media-overlay', { w: 1200, h: 700, cls: 'h-64 w-full object-cover' })}
  <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
  <div class="absolute inset-x-0 bottom-0 p-6">
    <span class="text-xs font-semibold uppercase tracking-wider text-indigo-300">Case study</span>
    <h3 class="mt-1 text-xl font-bold text-white">From idea to launch in four days</h3>
    <p class="mt-1 text-sm text-slate-200">How one team replaced a three-week build cycle with a single afternoon.</p>
  </div>
</div>`,
    },
    {
      id: 'map-placeholder',
      label: 'Map Placeholder',
      icon: 'MapPin',
      description: 'Decorative location panel',
      tags: ['media', 'map', 'location', 'contact'],
      html: `<div class="relative flex h-60 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-sky-100 via-slate-100 to-emerald-100">
  <div class="absolute left-6 top-8 h-px w-1/2 rotate-6 bg-slate-300"></div>
  <div class="absolute bottom-10 right-8 h-px w-2/5 -rotate-12 bg-slate-300"></div>
  <div class="absolute left-1/3 top-0 h-full w-px rotate-12 bg-slate-300"></div>
  <div class="relative flex flex-col items-center gap-2">
    <span class="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg">${icon('map-pin', 'h-5 w-5')}</span>
    <span class="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">121 Market Street, San Francisco</span>
  </div>
</div>`,
    },
    {
      id: 'icon-tile',
      label: 'Icon Tile',
      icon: 'Box',
      description: 'Grid of icon feature tiles',
      tags: ['media', 'icons', 'grid', 'features'],
      html: `<div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
  <div class="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm">
    <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">${icon('palette', 'h-5 w-5')}</span>
    <span class="text-xs font-medium text-slate-700">Design</span>
  </div>
  <div class="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm">
    <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">${icon('code', 'h-5 w-5')}</span>
    <span class="text-xs font-medium text-slate-700">Develop</span>
  </div>
  <div class="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm">
    <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600">${icon('chart-column', 'h-5 w-5')}</span>
    <span class="text-xs font-medium text-slate-700">Analyse</span>
  </div>
  <div class="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm">
    <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-50 text-rose-600">${icon('rocket', 'h-5 w-5')}</span>
    <span class="text-xs font-medium text-slate-700">Launch</span>
  </div>
</div>`,
    },
  ],
}
