import { describe, it, expect } from 'vitest'
import {
  SECTION_DEFS,
  ELEMENT_DEFS,
  ALL_DEFS,
  findDefById,
  findVariant,
  getSectionEntries,
  getElementCategoryEntries,
  getAllTileCount,
} from '@/data/library'
import { ICON_NAMES } from '@/lib/icons'
import { UI_ICONS } from '@/lib/uiIcons'
import { STARTER_PAGE, QUICK_STARTS, ELEMENT_CATEGORIES } from '@/data/catalog'

describe('library integrity', () => {
  it('has unique def ids across sections and elements', () => {
    const ids = ALL_DEFS.map((d) => d.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has 20 section families and 11 element categories', () => {
    expect(SECTION_DEFS).toHaveLength(20)
    expect(ELEMENT_DEFS.length).toBeGreaterThan(0)
    expect(ELEMENT_CATEGORIES).toHaveLength(11)
    expect(getElementCategoryEntries()).toHaveLength(11)
  })

  it('has unique variant ids and non-empty html for every block', () => {
    for (const def of ALL_DEFS) {
      if (def.kind !== 'block') continue
      expect(def.variants.length, `${def.id} should have variants`).toBeGreaterThan(0)
      const vids = def.variants.map((v) => v.id)
      expect(new Set(vids).size, `${def.id} variant ids unique`).toBe(vids.length)
      const noText = []
      for (const variant of def.variants) {
        expect(variant.html, `${def.id}:${variant.id} html`).toBeTruthy()
        expect(variant.html, `${def.id}:${variant.id} no undefined`).not.toContain('undefined')
        if (!/<(h[1-6]|p|a|button|span|li|label|blockquote|td|th|figcaption)\b/.test(variant.html)) {
          noText.push(`${def.id}:${variant.id}`)
        }
      }
      expect(noText, 'templates with editable text tags').toEqual([])
    }
  })

  it('only references known lucide-static icons in templates', () => {
    const missing = new Set()
    for (const def of ALL_DEFS) {
      if (def.kind !== 'block') continue
      for (const variant of def.variants) {
        const matches = variant.html.matchAll(/icon\('([a-z0-9-]+)'/g)
        for (const m of matches) {
          if (!ICON_NAMES.includes(m[1])) missing.add(`${def.id}:${variant.id} -> ${m[1]}`)
        }
      }
    }
    expect([...missing]).toEqual([])
  })

  it('only references known UI icons in catalog metadata', () => {
    const missing = new Set()
    for (const def of ALL_DEFS) {
      if (def.icon && !UI_ICONS[def.icon]) missing.add(`${def.id} -> ${def.icon}`)
      if (def.kind === 'block') {
        for (const v of def.variants) {
          if (v.icon && !UI_ICONS[v.icon]) missing.add(`${def.id}:${v.id} -> ${v.icon}`)
        }
      }
    }
    for (const cat of ELEMENT_CATEGORIES) {
      if (cat.icon && !UI_ICONS[cat.icon]) missing.add(`category ${cat.id} -> ${cat.icon}`)
    }
    expect([...missing]).toEqual([])
  })

  it('exposes the planned tile counts', () => {
    const counts = getAllTileCount()
    console.log('library counts:', counts)
    expect(counts.sectionCount).toBe(119)
    expect(counts.elementCount).toBeGreaterThanOrEqual(127)
  })

  it('builds palette entries with unique tile keys and resolvable lookups', () => {
    const entries = getSectionEntries()
    expect(entries).toHaveLength(20)
    const keys = [
      ...entries.flatMap((e) => e.tiles.map((t) => t.key)),
      ...getElementCategoryEntries().flatMap((c) => c.tiles.map((t) => t.key)),
    ]
    expect(new Set(keys).size).toBe(keys.length)

    for (const item of [...STARTER_PAGE, ...QUICK_STARTS]) {
      const def = findDefById(item.defId)
      expect(def, `${item.defId} exists`).toBeTruthy()
      expect(findVariant(item.defId, item.variantId), `${item.defId}:${item.variantId} exists`).toBeTruthy()
    }
  })

  it('every section family has at least one valid variant and every element def has required fields', () => {
    for (const def of SECTION_DEFS) {
      expect(def.label).toBeTruthy()
      expect(def.icon).toBeTruthy()
      for (const v of def.variants) {
        expect(v.label).toBeTruthy()
      }
    }
    for (const def of ELEMENT_DEFS) {
      if (def.kind !== 'element') continue
      expect(def.tag, `${def.id} tag`).toBeTruthy()
      expect(def.label, `${def.id} label`).toBeTruthy()
    }
  })
})
