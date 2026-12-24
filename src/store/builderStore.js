import { create } from 'zustand'
import { findDefById } from '@/data/library'
import { EXCLUSIVE_GROUPS, toggleClassStr } from '@/lib/classTools'
import {
  duplicateNode as duplicateNodeTree,
  deleteNode as deleteNodeTree,
  findParent,
  insertNode,
  moveNode as moveNodeTree,
  moveSibling as moveSiblingTree,
  subtreeIds,
} from '@/lib/node'
import { DEFAULT_BODY_FONT, DEFAULT_PAGE_TITLE } from '@/data/fonts'

const HISTORY_LIMIT = 50

const initialPanels =
  typeof window !== 'undefined'
    ? { palette: window.innerWidth >= 768, properties: window.innerWidth >= 768 }
    : { palette: true, properties: true }

const snapshot = (s) => ({
  nodes: structuredClone(s.nodes),
  rootIds: [...s.rootIds],
  counter: s.counter,
  page: { ...s.page },
})

const pushPast = (past, snap) => [...past, snap].slice(-HISTORY_LIMIT)

const buildHistoryPast = (s) => {
  const entries = [...s.past]
  if (s.transientBase) entries.push(s.transientBase)
  entries.push(snapshot(s))
  return entries.slice(-HISTORY_LIMIT)
}

const allocDocId = (doc) => {
  doc.counter += 1
  return `el${doc.counter}`
}

function nodeFromDef(def, variantId, id) {
  if (def.kind === 'block') {
    const variant = def.variants.find((v) => v.id === variantId) || def.variants[0]
    if (!variant) return null
    return {
      id,
      kind: 'block',
      defId: def.id,
      variantId: variant.id,
      label: `${def.label} · ${variant.label}`,
      icon: def.icon || 'Square',
      classes: def.wrapperClasses || '',
      attrs: {},
      html: variant.html,
    }
  }
  return {
    id,
    kind: 'element',
    defId: def.id,
    label: def.label,
    icon: def.icon || 'Square',
    tag: def.tag || 'div',
    classes: def.defaultClasses || '',
    attrs: { ...(def.attrs || {}) },
    content: def.defaultContent || '',
    rawContent: !!def.rawContent,
    isContainer: !!def.isContainer,
    isSelfClosing: !!def.isSelfClosing,
    children: [],
  }
}

const applyMutation = (set, get, mutate) => {
  const s = get()
  const doc = {
    nodes: structuredClone(s.nodes),
    rootIds: [...s.rootIds],
    counter: s.counter,
  }
  const result = mutate(doc) || {}
  if (result.changed === false) return null
  const past = buildHistoryPast(s)
  set({
    nodes: doc.nodes,
    rootIds: doc.rootIds,
    counter: doc.counter,
    past,
    future: [],
    transientBase: null,
    ...(result.patch || {}),
  })
  return result.value ?? true
}

export const useBuilderStore = create((set, get) => ({
  nodes: {},
  rootIds: [],
  counter: 0,
  selectedId: null,
  viewport: 'desktop',
  page: { title: DEFAULT_PAGE_TITLE, bodyFont: DEFAULT_BODY_FONT },
  panels: initialPanels,
  previewOpen: false,
  settingsOpen: false,
  past: [],
  future: [],
  transientBase: null,

  // ── selection & UI ────────────────────────────────────────
  selectNode: (id) => {
    const s = get()
    if (id && !s.nodes[id]) return
    const selectedId = id ?? null
    if (s.transientBase) {
      set({
        selectedId,
        past: pushPast(s.past, s.transientBase),
        future: [],
        transientBase: null,
      })
    } else {
      set({ selectedId })
    }
  },
  deselect: () => {
    const s = get()
    if (s.transientBase) {
      set({
        selectedId: null,
        past: pushPast(s.past, s.transientBase),
        future: [],
        transientBase: null,
      })
    } else {
      set({ selectedId: null })
    }
  },
  selectParent: () => {
    const s = get()
    if (!s.selectedId) return
    const pid = findParent({ nodes: s.nodes, rootIds: s.rootIds }, s.selectedId)
    if (pid) set({ selectedId: pid })
  },
  setViewport: (viewport) => set({ viewport }),
  togglePanel: (name) => set((s) => ({ panels: { ...s.panels, [name]: !s.panels[name] } })),
  setPanel: (name, open) => set((s) => ({ panels: { ...s.panels, [name]: open } })),
  openPreview: () => set({ previewOpen: true }),
  closePreview: () => {
    const s = get()
    if (s.transientBase) {
      set({
        previewOpen: false,
        past: pushPast(s.past, s.transientBase),
        future: [],
        transientBase: null,
      })
    } else {
      set({ previewOpen: false })
    }
  },
  openSettings: () => set({ settingsOpen: true }),
  closeSettings: () => {
    const s = get()
    if (s.transientBase) {
      set({
        settingsOpen: false,
        past: pushPast(s.past, s.transientBase),
        future: [],
        transientBase: null,
      })
    } else {
      set({ settingsOpen: false })
    }
  },

  // ── document mutations ────────────────────────────────────
  addFromLibrary: (payload, targetId = null, pos = 'root') => {
    const def = findDefById(payload?.defId)
    if (!def) return null
    return applyMutation(set, get, (doc) => {
      const id = allocDocId(doc)
      const node = nodeFromDef(def, payload.variantId, id)
      if (!node) return { changed: false }
      doc.nodes[id] = node
      insertNode(doc, id, targetId, pos)
      return { patch: { selectedId: id }, value: id }
    })
  },

  addBlocks: (payloads = []) => {
    return applyMutation(set, get, (doc) => {
      const ids = []
      payloads.forEach((payload) => {
        const def = findDefById(payload?.defId)
        if (!def) return
        const id = allocDocId(doc)
        const node = nodeFromDef(def, payload.variantId, id)
        if (!node) return
        doc.nodes[id] = node
        doc.rootIds.push(id)
        ids.push(id)
      })
      if (!ids.length) return { changed: false }
      return { patch: { selectedId: null }, value: ids }
    })
  },

  moveNode: (sourceId, targetId, pos) => {
    return applyMutation(set, get, (doc) => {
      const ok = moveNodeTree(doc, sourceId, targetId, pos)
      if (!ok) return { changed: false }
      return { patch: { selectedId: sourceId } }
    })
  },

  moveSibling: (id, dir) => {
    return applyMutation(set, get, (doc) => {
      const ok = moveSiblingTree(doc, id, dir)
      if (!ok) return { changed: false }
      return { patch: { selectedId: id } }
    })
  },

  deleteNode: (id) => {
    const s = get()
    if (!s.nodes[id]) return
    const removed = subtreeIds({ nodes: s.nodes, rootIds: s.rootIds }, id)
    applyMutation(set, get, (doc) => {
      deleteNodeTree(doc, id)
      const selectedId = removed.includes(s.selectedId) ? null : s.selectedId
      return { patch: { selectedId } }
    })
  },

  duplicateNode: (id) => {
    if (!get().nodes[id]) return
    return applyMutation(set, get, (doc) => {
      const cloneId = duplicateNodeTree(doc, id, () => allocDocId(doc))
      const orig = doc.nodes[id]
      const copy = doc.nodes[cloneId]
      if (orig && copy) copy.label = orig.label
      return { patch: { selectedId: cloneId }, value: cloneId }
    })
  },

  clearCanvas: () => {
    return applyMutation(set, get, (doc) => {
      if (!doc.rootIds.length) return { changed: false }
      doc.nodes = {}
      doc.rootIds = []
      return { patch: { selectedId: null } }
    })
  },

  updateNode: (id, patch, { transient = false } = {}) => {
    const s = get()
    const node = s.nodes[id]
    if (!node) return
    const docNodes = structuredClone(s.nodes)
    const target = docNodes[id]
    if (!target) return
    const clean = { ...patch }
    delete clean.id
    delete clean.kind
    delete clean.defId
    delete clean.children

    if (clean.attrs) {
      target.attrs = { ...(target.attrs || {}), ...clean.attrs }
      delete clean.attrs
    }
    Object.assign(target, clean)

    if (transient) {
      const base = s.transientBase || snapshot(s)
      set({ nodes: docNodes, transientBase: base })
    } else {
      set({
        nodes: docNodes,
        past: buildHistoryPast(s),
        future: [],
        transientBase: null,
      })
    }
  },

  commitTransient: () => {
    const s = get()
    if (!s.transientBase) return
    set({
      past: pushPast(s.past, s.transientBase),
      future: [],
      transientBase: null,
    })
  },

  setVariant: (id, variantId) => {
    return applyMutation(set, get, (doc) => {
      const node = doc.nodes[id]
      if (!node || node.kind !== 'block') return { changed: false }
      const def = findDefById(node.defId)
      if (!def) return { changed: false }
      const variant = def.variants.find((v) => v.id === variantId)
      if (!variant || node.variantId === variant.id) return { changed: false }
      node.variantId = variant.id
      node.html = variant.html
      node.label = `${def.label} · ${variant.label}`
      return {}
    })
  },

  toggleClass: (id, cls, exclusiveKey = null) => {
    return applyMutation(set, get, (doc) => {
      const node = doc.nodes[id]
      if (!node) return { changed: false }
      const regex = exclusiveKey ? EXCLUSIVE_GROUPS[exclusiveKey] : null
      node.classes = toggleClassStr(node.classes || '', cls, regex)
      return {}
    })
  },

  setClasses: (id, classes) => {
    return applyMutation(set, get, (doc) => {
      const node = doc.nodes[id]
      if (!node) return { changed: false }
      node.classes = classes || ''
      return {}
    })
  },

  setPage: (patch, { transient = false } = {}) => {
    const s = get()
    const nextPage = { ...s.page, ...patch }
    if (transient) {
      const base = s.transientBase || snapshot(s)
      set({ page: nextPage, transientBase: base })
    } else {
      set({
        page: nextPage,
        past: buildHistoryPast(s),
        future: [],
        transientBase: null,
      })
    }
  },

  // ── history ───────────────────────────────────────────────
  undo: () => {
    const s = get()
    if (!s.past.length) return
    const prev = s.past[s.past.length - 1]
    const current = snapshot(s)
    const selectedId = s.selectedId && prev.nodes[s.selectedId] ? s.selectedId : null
    set({
      nodes: structuredClone(prev.nodes),
      rootIds: [...prev.rootIds],
      counter: prev.counter,
      page: { ...prev.page },
      past: s.past.slice(0, -1),
      future: [...s.future, current].slice(-HISTORY_LIMIT),
      transientBase: null,
      selectedId,
    })
  },

  redo: () => {
    const s = get()
    if (!s.future.length) return
    const next = s.future[s.future.length - 1]
    const current = snapshot(s)
    const selectedId = s.selectedId && next.nodes[s.selectedId] ? s.selectedId : null
    set({
      nodes: structuredClone(next.nodes),
      rootIds: [...next.rootIds],
      counter: next.counter,
      page: { ...next.page },
      past: pushPast(s.past, current),
      future: s.future.slice(0, -1),
      transientBase: null,
      selectedId,
    })
  },
}))
