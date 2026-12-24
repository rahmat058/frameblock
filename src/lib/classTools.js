import { COLOR_FAMILY_IDS, COLOR_SHADES } from '@/data/colors'

export function tokenizeClasses(classStr) {
  return String(classStr || '').split(/\s+/).filter(Boolean)
}

export function joinClasses(list) {
  return list.join(' ')
}

export function hasClass(classStr, cls) {
  return tokenizeClasses(classStr).includes(cls)
}

export function toggleClassStr(classStr, cls, exclusiveRegex) {
  let list = tokenizeClasses(classStr)
  if (list.includes(cls)) {
    list = list.filter((c) => c !== cls)
  } else {
    if (exclusiveRegex) list = list.filter((c) => !exclusiveRegex.test(c))
    list.push(cls)
  }
  return joinClasses(list)
}

export function replaceExclusiveClass(classStr, cls, exclusiveRegex) {
  let list = tokenizeClasses(classStr).filter((c) => !exclusiveRegex.test(c))
  list.push(cls)
  return joinClasses(list)
}

export function removeClass(classStr, cls) {
  return joinClasses(tokenizeClasses(classStr).filter((c) => c !== cls))
}

export function addClass(classStr, cls) {
  const list = tokenizeClasses(classStr)
  if (!list.includes(cls)) list.push(cls)
  return joinClasses(list)
}

const familyGroup = `(?:${COLOR_FAMILY_IDS.join('|')})`
const shadeGroup = `(?:${COLOR_SHADES.join('|')})`

const colorRegex = (prefix, basics) =>
  new RegExp(`^(?:${prefix}-${familyGroup}-${shadeGroup}|${prefix}-(?:${basics.join('|')}))$`)

const SPACING_VALUES = ['0', '1', '2', '3', '4', '5', '6', '8', '10', '12', '16']
const spacingRegex = (prefix, extra = []) =>
  new RegExp(`^${prefix}-(?:${[...SPACING_VALUES, ...extra].join('|')})$`)

export const EXCLUSIVE_GROUPS = {
  'font-size': /^text-(?:xs|sm|base|lg|xl|[2-9]xl)$/,
  'text-align': /^text-(?:left|center|right|justify)$/,
  'text-color': colorRegex('text', ['white', 'black', 'transparent', 'current']),
  'font-weight': /^font-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$/,
  'font-family': /^font-(?:inter|jakarta|dm|poppins|montserrat|grotesk|josefin|roboto|opensans|rubik|lato|nunito|ubuntu|sourcesans|worksans|manrope|raleway|playfair|lora|merriweather|librebaskerville|neuton|arvo|mono)$/,
  'bg-color': colorRegex('bg', ['white', 'black', 'transparent']),
  'border-color': colorRegex('border', ['white', 'black', 'transparent']),
  p: spacingRegex('p'),
  px: spacingRegex('px'),
  py: spacingRegex('py'),
  m: spacingRegex('m', ['auto']),
  mx: spacingRegex('mx', ['auto']),
  my: spacingRegex('my', ['auto']),
  radius: /^rounded-(?:none|sm|md|lg|xl|2xl|3xl|full)$/,
  shadow: /^shadow-(?:none|sm|md|lg|xl|2xl|inner)$/,
  decoration: /^(?:underline|line-through|no-underline)$/,
  transform: /^(?:uppercase|lowercase|capitalize|normal-case)$/,
}

export const TYPOGRAPHY_PRESETS = {
  sizes: ['text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl', 'text-4xl', 'text-5xl', 'text-6xl'],
  weights: ['font-thin', 'font-extralight', 'font-light', 'font-normal', 'font-medium', 'font-semibold', 'font-bold', 'font-extrabold', 'font-black'],
  aligns: [
    { cls: 'text-left', label: 'Left' },
    { cls: 'text-center', label: 'Center' },
    { cls: 'text-right', label: 'Right' },
    { cls: 'text-justify', label: 'Justify' },
  ],
  decorations: [
    { cls: 'underline', label: 'Underline' },
    { cls: 'line-through', label: 'Strike' },
    { cls: 'no-underline', label: 'None' },
  ],
  transforms: [
    { cls: 'uppercase', label: 'UPPER' },
    { cls: 'lowercase', label: 'lower' },
    { cls: 'capitalize', label: 'Title' },
    { cls: 'normal-case', label: 'Normal' },
  ],
  italics: [{ cls: 'italic', label: 'Italic' }],
}

export const SPACING_PRESETS = [
  { id: 'p', label: 'Padding', prefix: 'p', values: SPACING_VALUES },
  { id: 'px', label: 'Padding X', prefix: 'px', values: SPACING_VALUES },
  { id: 'py', label: 'Padding Y', prefix: 'py', values: SPACING_VALUES },
  { id: 'm', label: 'Margin', prefix: 'm', values: [...SPACING_VALUES, 'auto'] },
  { id: 'mx', label: 'Margin X', prefix: 'mx', values: [...SPACING_VALUES, 'auto'] },
  { id: 'my', label: 'Margin Y', prefix: 'my', values: [...SPACING_VALUES, 'auto'] },
]

export const STYLE_PRESETS = {
  radius: ['rounded-none', 'rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-xl', 'rounded-2xl', 'rounded-full'],
  shadow: ['shadow-none', 'shadow-sm', 'shadow-md', 'shadow-lg', 'shadow-xl', 'shadow-2xl'],
}

export const COLOR_PRESETS = {
  families: COLOR_FAMILY_IDS,
  shades: COLOR_SHADES,
}

export function colorClass(kind, family, shade) {
  return `${kind}-${family}-${shade}`
}

// Mirror of the safelist authored in src/styles/index.css (keep in sync).
export const SAFELIST_GROUPS = {
  spacing: SPACING_PRESETS,
  fontTokens: ['inter', 'jakarta', 'dm', 'poppins', 'montserrat', 'grotesk', 'josefin', 'roboto', 'opensans', 'rubik', 'lato', 'nunito', 'ubuntu', 'sourcesans', 'worksans', 'manrope', 'raleway', 'playfair', 'lora', 'merriweather', 'librebaskerville', 'neuton', 'arvo', 'mono'],
  fontSizes: TYPOGRAPHY_PRESETS.sizes,
  fontWeights: TYPOGRAPHY_PRESETS.weights,
  aligns: TYPOGRAPHY_PRESETS.aligns.map((a) => a.cls),
  decorations: TYPOGRAPHY_PRESETS.decorations.map((d) => d.cls),
  transforms: TYPOGRAPHY_PRESETS.transforms.map((t) => t.cls),
  radius: STYLE_PRESETS.radius,
  shadow: STYLE_PRESETS.shadow,
  colorFamilies: COLOR_FAMILY_IDS,
  colorShades: COLOR_SHADES,
}
