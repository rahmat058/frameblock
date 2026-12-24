# Frameblock

🔗 **Live demo:** [https://frameblock.netlify.app](https://frameblock.netlify.app)

A visual page builder built with **Vite + React**, **Tailwind CSS 4** and **Lucide** icons. Drag ready-made sections onto a canvas, edit copy inline, tune typography, spacing and colors, then preview and export a standalone HTML page.

---

## ✨ Features

- **Massive library** — 119 section demos across 20 families (Heroes, Features, CTA, Pricing, Testimonials, FAQ, Stats, Team, Content, Steps, Blog, Gallery, Contact, Newsletter, Products, Navbars, Footers, Logos, Callouts, Animations) plus 127 element demos across 11 categories (Layout, Typography, Buttons, Micro Interactions, Cards, Alerts, Forms, Navigation, Media, Data Display, Overlays).
- **Variant switching** — every section family ships with multiple demos; swap the selected block to another variant from the properties panel (undoable).
- **Drag & drop + click-to-add** — drag tiles from the palette onto the canvas (pointer and touch) or click/tap them to insert relative to the current selection.
- **Nested composition** — containers, grids, stacks and card wrappers accept child elements; blocks are dropped before/after other blocks.
- **Inline editing** — double-click text on the canvas to edit it in place. Double-click inside a section block to edit any heading, paragraph, link or button inside it. Enter confirms, Esc cancels.
- **Properties panel** — content / block HTML, variant picker, image source & alt, link URL & target, Tailwind class chips, typography (size, weight, alignment, decoration, transform, italic), **24 font families**, spacing presets, colors (text / background / border palettes), radius & shadow presets, ID and inline style.
- **Fonts** — Inter (UI) plus 23 Google Fonts available per element and as the page body font: Plus Jakarta Sans, DM Sans, Poppins, Montserrat, Space Grotesk, Josefin Sans, Roboto, Open Sans, Rubik, Lato, Nunito, Ubuntu, Source Sans 3, Work Sans, Manrope, Raleway, Playfair Display, Lora, Merriweather, Libre Baskerville, Neuton, Arvo, JetBrains Mono.
- **Undo / Redo history** — snapshot-based history (up to 50 steps) for every document change, with transient edits coalesced into single steps.
- **Preview** — full-page preview in an iframe with desktop / tablet / mobile widths and "open in new tab".
- **Export HTML** — downloads a single standalone HTML file with the page title, only the fonts used, Tailwind classes and a small vanilla runtime for interactive demos (mobile nav, accordions, tabs, modals, dropdowns, billing toggle, slider, toasts, dismissibles).
- **Responsive builder UI** — panels collapse on desktop and become slide-in drawers with a backdrop on mobile; selecting a node opens the properties drawer on mobile.
- **Accessible controls** — labelled icon buttons, tooltips, keyboard shortcuts, focus rings.

---

## 🛠️ Tech stack

| Layer | Choice |
|---|---|
| Build tool | [Vite](https://vite.dev/) |
| UI | [React](https://react.dev/) 19 |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) (`@tailwindcss/vite`, CSS-first theme) |
| Icons | [Lucide](https://lucide.dev/) — `lucide-react` for the builder UI, `lucide-static` inline SVGs in templates |
| State | [Zustand](https://zustand.docs.pmnd.rs/) |
| Drag & drop | [@dnd-kit/core](https://docs.dndkit.com/) (mouse + touch sensors) |
| Utilities | `clsx`, `tailwind-merge` |
| Tests | [Vitest](https://vitest.dev/) + Testing Library (jsdom) |

---

## 🚀 Getting started

Requires Node.js 20+.

```bash
npm install
npm run dev        # start the dev server
npm run build      # production build to dist/
npm run preview    # preview the production build
npm run lint       # ESLint
npm test           # run the unit + smoke test suites
```

---

## 📁 Project structure

```
frameblock/
├── index.html                     # Vite entry + Google Fonts for all 24 curated families
├── vite.config.js                 # React + Tailwind 4 plugins, @ alias
├── src/
│   ├── main.jsx / App.jsx         # entry + builder shell (DndContext, toolbar, panels, modals)
│   ├── styles/
│   │   ├── index.css              # Tailwind import, @theme font tokens, @source inline safelist
│   │   └── editor.css             # canvas overlays (selection, drop indicators, editing states)
│   ├── store/
│   │   ├── builderStore.js        # document tree, selection, page settings, undo/redo history
│   │   ├── dragStore.js           # active drag & drop target
│   │   └── toastStore.js          # toast notifications
│   ├── data/
│   │   ├── catalog.js             # groups, element categories, starter page, quick starts
│   │   ├── fonts.js               # curated Google Fonts registry + URL/CSS builders
│   │   ├── colors.js              # curated Tailwind palette (12 families × 10 shades)
│   │   └── library/
│   │       ├── index.js           # def lookups, palette entries, tile counts
│   │       ├── shared.js          # shared class constants + template helpers
│   │       ├── elements/          # 11 element categories
│   │       └── sections/          # 20 section families (119 demos)
│   ├── lib/
│   │   ├── node.js                # tree helpers (insert, move, clone, delete, guards)
│   │   ├── classTools.js          # class token toggles + exclusive preset groups
│   │   ├── html.js                # tree → standalone HTML export
│   │   ├── exportRuntime.js       # small vanilla script for interactive demos
│   │   ├── icons.js               # lucide-static raw SVG map + icon() helper for templates
│   │   ├── uiIcons.js             # lucide-react icon map for the UI / palette metadata
│   │   ├── textTargets.js         # editable tag sets + findTextTarget
│   │   └── cn.js                  # clsx + tailwind-merge
│   ├── components/ui/             # IconButton, UiIcon, Modal, ConfirmDialog, Collapsible, …
│   ├── features/
│   │   ├── toolbar/               # Toolbar, PageSettingsDialog
│   │   ├── palette/               # Palette, PaletteTile, search hook
│   │   ├── canvas/                # CanvasArea, CanvasNode, CanvasBar, FloatingToolbar,
│   │   │                          # useCanvasDnd, useInlineEditing, DragOverlayCard
│   │   ├── properties/            # PropertiesPanel, sections/, controls/
│   │   ├── preview/               # PreviewModal
│   │   └── shortcuts/             # useKeyboardShortcuts
│   ├── hooks/                     # useMediaQuery, useElementRect
│   └── __tests__/                 # app smoke test (jsdom)
└── public/favicon.svg
```

---

## ⌨️ Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl / Cmd + Z` | Undo |
| `Ctrl / Cmd + Shift + Z` or `Ctrl + Y` | Redo |
| `Ctrl / Cmd + D` | Duplicate selected element |
| `Delete` / `Backspace` | Delete selected element |
| `Escape` | Deselect, close preview / dialogs, cancel inline edit |
| Double-click | Edit text inline (or text inside a block) |
| `Enter` | Confirm inline edit (block tags allow new lines) |
| `Shift + Enter` | Insert a new line inside multi-line elements |

Shortcuts are ignored while typing in inputs, textareas, selects or inline-editable text.

---

## 📤 Export notes

Exported HTML is self-contained apart from CDN resources:

- **Tailwind CSS** is loaded via the browser build script
  `https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4` so any Tailwind utility class in the page works without a build step. Tailwind's browser build is intended for prototyping; for a production site you can compile the used classes locally with the Tailwind CLI instead.
- **Fonts** — only the font families actually used in the page (plus the body font) are linked from Google Fonts.
- **Icons** are inline Lucide SVGs, so no icon font or script is required.
- **Demo images** use `picsum.photos` seeded URLs and require internet access.
- **Interactive demos** (mobile navbars, FAQ accordions, tabs, modals, dropdowns, pricing billing toggle, slider, toasts, dismissible notices) run a small inline script embedded in the exported file.

The preview modal uses the same `generateFullHTML()` pipeline as the export, so what you preview is exactly what you download.

---

## 🎨 Canvas editing rules

- Canvas nodes are React-rendered **elements** (container divs, headings, paragraphs, buttons, images, etc.) or **blocks** (prebuilt Tailwind HTML sections).
- Click a node to select it; use the floating toolbar for move up/down, select parent, duplicate and delete.
- Hovering shows the node label; structural containers show a subtle dashed outline.
- `data-bld-*` attributes and `src/styles/editor.css` render selection outlines, drop indicators and editing states — none of these leak into the preview or exported HTML.

---

## 📄 License

© 2026 Frameblock — All rights reserved.
