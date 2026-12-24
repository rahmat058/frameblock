export const EDITABLE_TAGS = new Set([
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'a', 'button', 'span',
  'blockquote', 'code', 'small', 'strong', 'em', 'label', 'li',
  'td', 'th', 'caption', 'figcaption', 'legend', 'cite', 'mark',
  'del', 'ins',
])

export const INNER_EDITABLE_TAGS = new Set([
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'a', 'button', 'span',
  'li', 'label', 'small', 'strong', 'em', 'th', 'td', 'figcaption',
  'blockquote', 'cite', 'mark',
])

export const MULTILINE_TAGS = new Set(['p', 'blockquote', 'pre', 'li', 'td', 'th', 'div'])

export function isElementTextEditable(node) {
  if (!node || node.kind !== 'element') return false
  if (node.isContainer || node.isSelfClosing) return false
  return EDITABLE_TAGS.has(node.tag)
}

export function findTextTarget(startEl, boundaryEl) {
  let el = startEl
  while (el && el !== boundaryEl) {
    if (el.nodeType === 1 && INNER_EDITABLE_TAGS.has(el.tagName.toLowerCase())) return el
    el = el.parentElement
  }
  return null
}
