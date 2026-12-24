export const GROUPS = [
  { id: 'sections', label: 'Sections', icon: 'LayoutTemplate', description: 'Prebuilt landing-page sections' },
  { id: 'elements', label: 'Elements', icon: 'Blocks', description: 'Editable primitives and components' },
]

export const ELEMENT_CATEGORIES = [
  { id: 'layout', label: 'Layout', icon: 'LayoutGrid', description: 'Containers, grids and spacing helpers' },
  { id: 'typography', label: 'Typography', icon: 'Type', description: 'Headings, paragraphs and text styles' },
  { id: 'buttons', label: 'Buttons', icon: 'MousePointerClick', description: 'Calls to action and button styles' },
  { id: 'micro-interactions', label: 'Micro Interactions', icon: 'MousePointerClick', description: 'Animated icon buttons, toggles and hover feedback' },
  { id: 'cards', label: 'Cards', icon: 'Square', description: 'Content cards and containers' },
  { id: 'alerts', label: 'Alerts', icon: 'TriangleAlert', description: 'Inline messages and callouts' },
  { id: 'forms', label: 'Forms', icon: 'TextCursorInput', description: 'Inputs, selects and complete forms' },
  { id: 'navigation', label: 'Navigation', icon: 'Menu', description: 'Breadcrumbs, pagination, tabs and steps' },
  { id: 'media', label: 'Media', icon: 'Image', description: 'Images, avatars, video and overlays' },
  { id: 'data-display', label: 'Data Display', icon: 'Table', description: 'Tables, lists, badges and progress' },
  { id: 'overlays', label: 'Overlays', icon: 'Layers', description: 'Accordions, modals, dropdowns and toasts' },
]

export const ELEMENT_CATEGORY_BY_ID = Object.fromEntries(ELEMENT_CATEGORIES.map((c) => [c.id, c]))

export const STARTER_PAGE = [
  { defId: 'navbars', variantId: 'light' },
  { defId: 'hero', variantId: 'gradient' },
  { defId: 'features', variantId: '3-col-icons' },
  { defId: 'cta', variantId: 'centered' },
  { defId: 'footers', variantId: 'four-column' },
]

export const QUICK_STARTS = [
  { defId: 'hero', variantId: 'gradient', label: 'Hero' },
  { defId: 'features', variantId: '3-col-icons', label: 'Features' },
  { defId: 'cta', variantId: 'centered', label: 'CTA' },
  { defId: 'footers', variantId: 'four-column', label: 'Footer' },
]
