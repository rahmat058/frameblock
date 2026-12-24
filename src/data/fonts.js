export const FONTS = [
  { token: 'inter', label: 'Inter', googleFamily: 'Inter', stack: '"Inter", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700;800' },
  { token: 'jakarta', label: 'Plus Jakarta Sans', googleFamily: 'Plus Jakarta Sans', stack: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700;800' },
  { token: 'dm', label: 'DM Sans', googleFamily: 'DM Sans', stack: '"DM Sans", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700' },
  { token: 'poppins', label: 'Poppins', googleFamily: 'Poppins', stack: '"Poppins", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700;800' },
  { token: 'montserrat', label: 'Montserrat', googleFamily: 'Montserrat', stack: '"Montserrat", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700;800' },
  { token: 'grotesk', label: 'Space Grotesk', googleFamily: 'Space Grotesk', stack: '"Space Grotesk", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700' },
  { token: 'josefin', label: 'Josefin Sans', googleFamily: 'Josefin Sans', stack: '"Josefin Sans", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700' },
  { token: 'roboto', label: 'Roboto', googleFamily: 'Roboto', stack: '"Roboto", ui-sans-serif, system-ui, sans-serif', weights: '400;500;700;900' },
  { token: 'opensans', label: 'Open Sans', googleFamily: 'Open Sans', stack: '"Open Sans", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700;800' },
  { token: 'rubik', label: 'Rubik', googleFamily: 'Rubik', stack: '"Rubik", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700;800' },
  { token: 'lato', label: 'Lato', googleFamily: 'Lato', stack: '"Lato", ui-sans-serif, system-ui, sans-serif', weights: '400;700;900' },
  { token: 'nunito', label: 'Nunito', googleFamily: 'Nunito', stack: '"Nunito", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700;800' },
  { token: 'ubuntu', label: 'Ubuntu', googleFamily: 'Ubuntu', stack: '"Ubuntu", ui-sans-serif, system-ui, sans-serif', weights: '400;500;700' },
  { token: 'sourcesans', label: 'Source Sans 3', googleFamily: 'Source Sans 3', stack: '"Source Sans 3", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700;800' },
  { token: 'worksans', label: 'Work Sans', googleFamily: 'Work Sans', stack: '"Work Sans", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700;800' },
  { token: 'manrope', label: 'Manrope', googleFamily: 'Manrope', stack: '"Manrope", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700;800' },
  { token: 'raleway', label: 'Raleway', googleFamily: 'Raleway', stack: '"Raleway", ui-sans-serif, system-ui, sans-serif', weights: '400;500;600;700;800' },
  { token: 'playfair', label: 'Playfair Display', googleFamily: 'Playfair Display', stack: '"Playfair Display", ui-serif, Georgia, serif', weights: '400;500;600;700;800' },
  { token: 'lora', label: 'Lora', googleFamily: 'Lora', stack: '"Lora", ui-serif, Georgia, serif', weights: '400;500;600;700' },
  { token: 'merriweather', label: 'Merriweather', googleFamily: 'Merriweather', stack: '"Merriweather", ui-serif, Georgia, serif', weights: '400;700;900' },
  { token: 'librebaskerville', label: 'Libre Baskerville', googleFamily: 'Libre Baskerville', stack: '"Libre Baskerville", ui-serif, Georgia, serif', weights: '400;700' },
  { token: 'neuton', label: 'Neuton', googleFamily: 'Neuton', stack: '"Neuton", ui-serif, Georgia, serif', weights: '400;700' },
  { token: 'arvo', label: 'Arvo', googleFamily: 'Arvo', stack: '"Arvo", ui-serif, Georgia, serif', weights: '400;700' },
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
