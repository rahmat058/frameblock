import { useState } from 'react'
import { motion } from 'motion/react'
import { useBuilderStore } from '@/store/builderStore'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { findDefById } from '@/data/library'
import { cn } from '@/lib/cn'
import UiIcon from '@/components/ui/UiIcon'
import Collapsible from '@/components/ui/Collapsible'
import EmptyState from '@/components/ui/EmptyState'
import VariantPicker from './sections/VariantPicker'
import ContentControls from './sections/ContentControls'
import ClassesEditor from './sections/ClassesEditor'
import TypographyControls from './sections/TypographyControls'
import SpacingControls from './sections/SpacingControls'
import ColorControls from './sections/ColorControls'
import StyleControls from './sections/StyleControls'
import AttributesControls from './sections/AttributesControls'

const DEFAULT_OPEN = {
  variant: true,
  content: true,
  classes: true,
  typography: true,
  spacing: false,
  colors: false,
  style: false,
  attrs: false,
}

export default function PropertiesPanel() {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const open = useBuilderStore((s) => s.panels.properties)
  const node = useBuilderStore((s) => (s.selectedId ? s.nodes[s.selectedId] : null))
  const [openMap, setOpenMap] = useState(DEFAULT_OPEN)

  if (!isMobile && !open) return null

  const toggleSection = (key) => setOpenMap((prev) => ({ ...prev, [key]: !prev[key] }))

  const def = node ? findDefById(node.defId) : null
  const variantCount = def && def.kind === 'block' ? def.variants.length : 0
  const showVariant = !!node && node.kind === 'block' && variantCount > 1
  const showContent =
    !!node &&
    (node.kind === 'block' ||
      node.tag === 'img' ||
      (!node.isContainer && !node.isSelfClosing))

  return (
    <motion.aside
      aria-label="Properties"
      aria-hidden={!open ? true : undefined}
      initial={false}
      animate={{ x: isMobile && !open ? '100%' : 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 38, mass: 0.8 }}
      className={cn(
        'flex flex-col overflow-hidden border-l border-slate-200 bg-slate-50',
        isMobile
          ? 'fixed bottom-7 right-0 top-[52px] z-40 w-80 max-w-[88vw] bg-white shadow-2xl'
          : 'w-72 shrink-0',
        isMobile && !open && 'pointer-events-none',
      )}
    >
      {!node ? (
        <EmptyState
          icon="MousePointer"
          title="Nothing selected"
          text="Select an element on the canvas to edit its content, typography, spacing and colors."
          className="flex-1 px-6"
        />
      ) : (
        <>
          <div className="flex shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-3.5 py-3">
            <span className="flex max-w-[150px] items-center gap-1.5 rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-semibold text-white">
              {node.icon ? <UiIcon name={node.icon} className="h-3 w-3 shrink-0" /> : null}
              <span className="truncate">{node.label}</span>
            </span>
            <code className="ml-auto rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
              {node.kind === 'block' ? 'Block' : `<${node.tag}>`}
            </code>
          </div>

          <div className="bld-scroll flex-1 overflow-y-auto pb-10">
            {showVariant ? (
              <Collapsible
                title="Variant"
                icon="Layers"
                meta={variantCount}
                open={!!openMap.variant}
                onToggle={() => toggleSection('variant')}
              >
                <div className="px-3.5 pb-3.5 pt-1">
                  <VariantPicker node={node} />
                </div>
              </Collapsible>
            ) : null}

            {showContent ? (
              <Collapsible
                title={node.kind === 'block' ? 'HTML' : 'Content'}
                icon="PenTool"
                open={!!openMap.content}
                onToggle={() => toggleSection('content')}
              >
                <div className="px-3.5 pb-3.5 pt-1">
                  <ContentControls node={node} />
                </div>
              </Collapsible>
            ) : null}

            <Collapsible
              title="Classes"
              icon="Code"
              meta={node.classes ? node.classes.split(/\s+/).filter(Boolean).length : 0}
              open={!!openMap.classes}
              onToggle={() => toggleSection('classes')}
            >
              <div className="px-3.5 pb-3.5 pt-1">
                <ClassesEditor node={node} />
              </div>
            </Collapsible>

            <Collapsible
              title="Typography & Font"
              icon="Type"
              open={!!openMap.typography}
              onToggle={() => toggleSection('typography')}
            >
              <div className="px-3.5 pb-3.5 pt-1">
                <TypographyControls node={node} />
              </div>
            </Collapsible>

            <Collapsible
              title="Spacing"
              icon="Maximize2"
              open={!!openMap.spacing}
              onToggle={() => toggleSection('spacing')}
            >
              <div className="px-3.5 pb-3.5 pt-1">
                <SpacingControls node={node} />
              </div>
            </Collapsible>

            <Collapsible
              title="Colors"
              icon="Palette"
              open={!!openMap.colors}
              onToggle={() => toggleSection('colors')}
            >
              <div className="px-3.5 pb-3.5 pt-1">
                <ColorControls node={node} />
              </div>
            </Collapsible>

            <Collapsible
              title="Radius & Shadow"
              icon="Square"
              open={!!openMap.style}
              onToggle={() => toggleSection('style')}
            >
              <div className="px-3.5 pb-3.5 pt-1">
                <StyleControls node={node} />
              </div>
            </Collapsible>

            <Collapsible
              title="Attributes"
              icon="Settings"
              open={!!openMap.attrs}
              onToggle={() => toggleSection('attrs')}
            >
              <div className="px-3.5 pb-3.5 pt-1">
                <AttributesControls node={node} />
              </div>
            </Collapsible>
          </div>
        </>
      )}
    </motion.aside>
  )
}
