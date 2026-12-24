import { useState } from 'react'
import { motion } from 'motion/react'
import { Search, X } from 'lucide-react'
import { useBuilderStore } from '@/store/builderStore'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/cn'
import UiIcon from '@/components/ui/UiIcon'
import { getAllTileCount } from '@/data/library'
import Collapsible from '@/components/ui/Collapsible'
import { usePaletteSearch } from './usePaletteSearch'
import PaletteTile from './PaletteTile'

const TILE_COUNT = getAllTileCount().total

function GroupHeader({ icon, label, count }) {
  return (
    <div className="flex items-center gap-2 px-3 pb-1 pt-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
      <UiIcon name={icon} className="h-3.5 w-3.5" />
      <span className="flex-1">{label}</span>
      <span className="font-medium normal-case tracking-normal">{count}</span>
    </div>
  )
}

function TileGrid({ tiles, onAdded }) {
  return (
    <div className="grid grid-cols-2 gap-1.5 px-2.5 pb-2.5 pt-1">
      {tiles.map((tile) => (
        <PaletteTile key={tile.key} tile={tile} onAdded={onAdded} />
      ))}
    </div>
  )
}

export default function Palette() {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const open = useBuilderStore((s) => s.panels.palette)
  const setPanel = useBuilderStore((s) => s.setPanel)
  const [query, setQuery] = useState('')
  const [openSections, setOpenSections] = useState(() => ({ hero: true }))
  const [openElements, setOpenElements] = useState(() => ({ layout: true }))

  const { isSearching, sections, elements, resultCount } = usePaletteSearch(query)

  if (!isMobile && !open) return null

  const handleAdded = () => {
    if (isMobile) setPanel('palette', false)
  }

  const sectionCount = sections.reduce((sum, e) => sum + e.tiles.length, 0)
  const elementCount = elements.reduce((sum, e) => sum + e.tiles.length, 0)

  return (
    <motion.aside
      aria-label="Component library"
      aria-hidden={!open ? true : undefined}
      initial={false}
      animate={{ x: isMobile && !open ? '-100%' : 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 38, mass: 0.8 }}
      className={cn(
        'flex flex-col overflow-hidden border-r border-slate-200 bg-white',
        isMobile
          ? 'fixed bottom-7 left-0 top-[52px] z-40 w-72 max-w-[85vw] shadow-2xl'
          : 'w-72 shrink-0',
        isMobile && !open && 'pointer-events-none',
      )}
    >
      <div className="border-b border-slate-200 p-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${TILE_COUNT} demos...`}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-7 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 transition hover:text-slate-600"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="bld-scroll flex-1 overflow-y-auto pb-6">
        {isSearching ? (
          resultCount === 0 ? (
            <div className="px-5 py-10 text-center text-xs leading-5 text-slate-500">
              No demos match “{query}”.
              <br />
              Try “hero”, “pricing”, “form” or “card”.
            </div>
          ) : (
            <div>
              <GroupHeader
                icon="Search"
                label={`Results for “${query}”`}
                count={resultCount}
              />
              {sections.map((entry) => (
                <div key={entry.id}>
                  <div className="flex items-center gap-2 px-3 pb-0.5 pt-2 text-[11px] font-semibold text-slate-500">
                    <UiIcon name={entry.icon} className="h-3.5 w-3.5" />
                    {entry.label}
                  </div>
                  <TileGrid tiles={entry.tiles} onAdded={handleAdded} />
                </div>
              ))}
              {elements.map((entry) => (
                <div key={entry.id}>
                  <div className="flex items-center gap-2 px-3 pb-0.5 pt-2 text-[11px] font-semibold text-slate-500">
                    <UiIcon name={entry.icon} className="h-3.5 w-3.5" />
                    {entry.label}
                  </div>
                  <TileGrid tiles={entry.tiles} onAdded={handleAdded} />
                </div>
              ))}
            </div>
          )
        ) : (
          <div>
            <GroupHeader icon="LayoutTemplate" label="Sections" count={sectionCount} />
            {sections.map((entry) => (
              <Collapsible
                key={entry.id}
                title={entry.label}
                icon={entry.icon}
                meta={entry.tiles.length}
                dense
                className="border-b-slate-100"
                open={!!openSections[entry.id]}
                onToggle={() =>
                  setOpenSections((prev) => ({ ...prev, [entry.id]: !prev[entry.id] }))
                }
              >
                <TileGrid tiles={entry.tiles} onAdded={handleAdded} />
              </Collapsible>
            ))}

            <GroupHeader icon="Blocks" label="Elements" count={elementCount} />
            {elements.map((entry) => (
              <Collapsible
                key={entry.id}
                title={entry.label}
                icon={entry.icon}
                meta={entry.tiles.length}
                dense
                className="border-b-slate-100"
                open={!!openElements[entry.id]}
                onToggle={() =>
                  setOpenElements((prev) => ({ ...prev, [entry.id]: !prev[entry.id] }))
                }
              >
                <TileGrid tiles={entry.tiles} onAdded={handleAdded} />
              </Collapsible>
            ))}
          </div>
        )}
      </div>
    </motion.aside>
  )
}
