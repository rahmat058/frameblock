import { sectionDefs } from './sections/index.js'
import { elementCategories } from './elements/index.js'
import { ELEMENT_CATEGORIES as CATEGORY_META } from '@/data/catalog'

export const SECTION_DEFS = sectionDefs
export const ELEMENT_DEF_CATEGORIES = elementCategories
export const ELEMENT_DEFS = elementCategories.flatMap((c) => c.items)
export const ALL_DEFS = [...SECTION_DEFS, ...ELEMENT_DEFS]

const DEF_BY_ID = new Map(ALL_DEFS.map((def) => [def.id, def]))

export function findDefById(id) {
  return DEF_BY_ID.get(id) || null
}

export function findVariant(defId, variantId) {
  const def = findDefById(defId)
  if (!def || def.kind !== 'block') return null
  return def.variants.find((v) => v.id === variantId) || def.variants[0] || null
}

function blockTiles(def) {
  return def.variants.map((variant) => ({
    key: `${def.id}:${variant.id}`,
    defId: def.id,
    variantId: variant.id,
    label: variant.label,
    fullLabel: `${def.label} · ${variant.label}`,
    icon: variant.icon || def.icon,
    description: variant.description || def.description || '',
    tags: [def.label.toLowerCase(), ...(variant.tags || [])],
  }))
}

function elementTile(def) {
  return {
    key: def.id,
    defId: def.id,
    variantId: null,
    label: def.label,
    fullLabel: def.label,
    icon: def.icon,
    description: def.description || '',
    tags: [def.label.toLowerCase(), ...(def.tags || [])],
  }
}

export function getSectionEntries() {
  return SECTION_DEFS.map((def) => ({
    id: def.id,
    label: def.label,
    icon: def.icon,
    description: def.description,
    tiles: blockTiles(def),
  }))
}

export function getElementCategoryEntries() {
  return CATEGORY_META.map((meta) => {
    const cat = elementCategories.find((c) => c.id === meta.id)
    const items = cat ? cat.items : []
    const tiles = items.flatMap((def) => (def.kind === 'block' ? blockTiles(def) : [elementTile(def)]))
    return { ...meta, tiles }
  })
}

export function getAllTileCount() {
  const sectionCount = SECTION_DEFS.reduce((sum, d) => sum + d.variants.length, 0)
  const elementCount = ELEMENT_DEFS.reduce((sum, d) => sum + (d.kind === 'block' ? d.variants.length : 1), 0)
  return { sectionCount, elementCount, total: sectionCount + elementCount }
}
