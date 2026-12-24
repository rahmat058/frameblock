import { useMemo } from 'react'
import { getSectionEntries, getElementCategoryEntries } from '@/data/library'

const SECTION_ENTRIES = getSectionEntries()
const ELEMENT_ENTRIES = getElementCategoryEntries()

export function usePaletteSearch(query) {
  const q = query.trim().toLowerCase()

  return useMemo(() => {
    if (!q) {
      return {
        isSearching: false,
        sections: SECTION_ENTRIES,
        elements: ELEMENT_ENTRIES,
        resultCount: 0,
      }
    }

    const matches = (tile) => {
      const haystack = `${tile.fullLabel} ${tile.description} ${(tile.tags || []).join(' ')}`.toLowerCase()
      return haystack.includes(q)
    }

    const sections = SECTION_ENTRIES.map((entry) => ({
      ...entry,
      tiles: entry.tiles.filter(matches),
    })).filter((entry) => entry.tiles.length)

    const elements = ELEMENT_ENTRIES.map((entry) => ({
      ...entry,
      tiles: entry.tiles.filter(matches),
    })).filter((entry) => entry.tiles.length)

    const resultCount =
      sections.reduce((sum, e) => sum + e.tiles.length, 0) +
      elements.reduce((sum, e) => sum + e.tiles.length, 0)

    return { isSearching: true, sections, elements, resultCount }
  }, [q])
}
