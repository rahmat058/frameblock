import { RUNTIME_JS } from './exportRuntime'
import motionCss from '@/styles/motion.css?raw'
import {
  FONT_BY_TOKEN,
  DEFAULT_BODY_FONT,
  DEFAULT_PAGE_TITLE,
  buildFontCss,
  buildGoogleFontsUrl,
  collectFontTokens,
  fontClass,
} from '@/data/fonts'

export function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export function escAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function buildAttrs(node) {
  const parts = []
  const attrs = node.attrs || {}
  if (attrs.id) parts.push(`id="${escAttr(attrs.id)}"`)
  if (node.classes) parts.push(`class="${escAttr(node.classes)}"`)
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'id' || key === 'class') continue
    if (value === undefined || value === null || value === '') continue
    parts.push(`${key}="${escAttr(value)}"`)
  }
  return parts.length ? ' ' + parts.join(' ') : ''
}

function indentHtml(html, indent) {
  return String(html || '')
    .split('\n')
    .map((line) => indent + line.trim())
    .filter((line) => line.trim())
    .join('\n')
}

export function serializeNode(node, nodes, depth = 0) {
  if (!node) return ''
  const indent = '  '.repeat(depth)
  const attrStr = buildAttrs(node)

  if (node.kind === 'block') {
    const html = node.html || ''
    return `${indent}<div${attrStr}>\n${indentHtml(html, indent + '  ')}\n${indent}</div>`
  }

  if (node.isSelfClosing) {
    return `${indent}<${node.tag}${attrStr}>`
  }

  if (node.rawContent) {
    return `${indent}<${node.tag}${attrStr}>${node.content || ''}</${node.tag}>`
  }

  if (node.isContainer) {
    const children = (node.children || [])
      .map((cid) => serializeNode(nodes[cid], nodes, depth + 1))
      .filter(Boolean)
      .join('\n')
    if (!children.trim()) return `${indent}<${node.tag}${attrStr}></${node.tag}>`
    return `${indent}<${node.tag}${attrStr}>\n${children}\n${indent}</${node.tag}>`
  }

  return `${indent}<${node.tag}${attrStr}>${escHtml(node.content)}</${node.tag}>`
}

export function serializeDocument({ nodes, rootIds }) {
  return (rootIds || [])
    .map((id) => serializeNode(nodes[id], nodes, 0))
    .filter(Boolean)
    .join('\n')
}

export function generateFullHTML(state) {
  const { nodes = {}, rootIds = [], page = {} } = state || {}
  const body = serializeDocument({ nodes, rootIds })
  const title = page.title || DEFAULT_PAGE_TITLE
  const bodyFont = FONT_BY_TOKEN[page.bodyFont] ? page.bodyFont : DEFAULT_BODY_FONT

  const usedFonts = new Set(collectFontTokens(body))
  usedFonts.add(bodyFont)
  const fontTokens = [...usedFonts]
  const fontUrl = buildGoogleFontsUrl(fontTokens)
  const fontCss = buildFontCss(fontTokens)

  const headParts = [
    '<meta charset="UTF-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
    `<title>${escHtml(title)}</title>`,
    '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>',
    `<style>
${motionCss}
button:not(:disabled),
[role="button"]:not([aria-disabled="true"]),
a[href],
summary,
select:not(:disabled) {
  cursor: pointer;
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
</style>`,
  ]
  if (fontUrl) headParts.push(`<link rel="preconnect" href="https://fonts.googleapis.com">`)
  if (fontUrl) headParts.push(`<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`)
  if (fontUrl) headParts.push(`<link rel="stylesheet" href="${escAttr(fontUrl)}">`)
  if (fontCss) headParts.push(`<style>\n${fontCss}\n</style>`)

  return `<!DOCTYPE html>
<html lang="en">
<head>
${headParts.map((line) => '  ' + line).join('\n')}
</head>
<body class="${fontClass(bodyFont)} antialiased bg-white text-slate-900">
${body}
  <script>
${indentHtml(RUNTIME_JS, '    ')}
  </script>
</body>
</html>`
}

export function slugifyTitle(title) {
  const slug = String(title || DEFAULT_PAGE_TITLE)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return slug || 'page'
}
