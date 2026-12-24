export const FONTS = [
  { token: 'inter', label: 'Inter', googleFamily: 'Inter', stack: '"Inter", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700;800' },
  { token: 'jakarta', label: 'Plus Jakarta Sans', googleFamily: 'Plus Jakarta Sans', stack: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700;800' },
  { token: 'dm', label: 'DM Sans', googleFamily: 'DM Sans', stack: '"DM Sans", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700' },
  { token: 'poppins', label: 'Poppins', googleFamily: 'Poppins', stack: '"Poppins", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700;800' },
  { token: 'montserrat', label: 'Montserrat', googleFamily: 'Montserrat', stack: '"Montserrat", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700;800' },
  { token: 'grotesk', label: 'Space Grotesk', googleFamily: 'Space Grotesk', stack: '"Space Grotesk", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700' },
  { token: 'playfair', label: 'Playfair Display', googleFamily: 'Playfair Display', stack: '"Playfair Display", ui-serif, Georgia, serif', weights: '400;500;600;700;800' },
  { token: 'lora', label: 'Lora', googleFamily: 'Lora', stack: '"Lora", ui-serif, Georgia, serif', weights: '400;500;600;700' },
  { token: 'merriweather', label: 'Merriweather', googleFamily: 'Merriweather', stack: '"Merriweather", ui-serif, Georgia, serif', weights: '400;700;900' },
  { token: 'mono', label: 'JetBrains Mono', googleFamily: 'JetBrains Mono', stack: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace', weights: '400;500;600;700' },
]

export const FONT_BY_TOKEN = Object.fromEntries(FONTS.map((f) => [f.token, f]))
export const FONT_TOKENS = FONTS.map((f) => f.token)
export const DEFAULT_BODY_FONT = 'inter'
export const DEFAULT_PAGE_TITLE = 'My Page'

export function fontClass(token) {
  return `font-${token}`
}

export function buildGoogleFontsUrl(tokens) {
  const unique = [...new Set(tokens)].filter((t) => FONT_BY_TOKEN[t])
  if (!unique.length) return ''
  const params = unique.map((token) => {
    const font = FONT_BY_TOKEN[token]
    return `family=${font.googleFamily.replace(/ /g, '+')}:wght@${font.weights}`
  })
  return `https://fonts.googleapis.com/css2?${params.join('&')}&display=swap`
}

const FONT_CLASS_RE = new RegExp(`\\bfont-(?:${FONT_TOKENS.join('|')})\\b`, 'g')

export function collectFontTokens(html) {
  const found = new Set()
  const matches = String(html || '').match(FONT_CLASS_RE) || []
  for (const m of matches) found.add(m.replace('font-', ''))
  return [...found]
}

export function buildFontCss(tokens) {
  const unique = [...new Set(tokens)].filter((t) => FONT_BY_TOKEN[t])
  return unique
    .map((token) => `.font-${token}{font-family:${FONT_BY_TOKEN[token].stack}}`)
    .join('\n')
}
