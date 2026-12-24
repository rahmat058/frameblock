import { describe, it, expect, beforeEach } from 'vitest'
import { useBuilderStore } from '@/store/builderStore'

const initial = {
  nodes: {},
  rootIds: [],
  counter: 0,
  selectedId: null,
  viewport: 'desktop',
  page: { title: 'My Page', bodyFont: 'inter' },
  panels: { palette: true, properties: true },
  previewOpen: false,
  settingsOpen: false,
  past: [],
  future: [],
  transientBase: null,
}

describe('builder store', () => {
  beforeEach(() => {
    useBuilderStore.setState(structuredClone(initial))
  })

  it('adds library blocks and selects them', () => {
    const id = useBuilderStore.getState().addFromLibrary({ defId: 'hero', variantId: 'gradient' }, null, 'root')
    const s = useBuilderStore.getState()
    expect(id).toBe('el1')
    expect(s.rootIds).toEqual(['el1'])
    expect(s.nodes.el1.kind).toBe('block')
    expect(s.nodes.el1.variantId).toBe('gradient')
    expect(s.nodes.el1.label).toBe('Hero · Gradient')
    expect(s.nodes.el1.html).toContain('<section')
    expect(s.selectedId).toBe('el1')
    expect(s.past).toHaveLength(1)
  })

  it('adds elements and nests them inside containers', () => {
    const store = useBuilderStore.getState()
    const containerId = store.addFromLibrary({ defId: 'container' }, null, 'root')
    useBuilderStore.getState().addFromLibrary({ defId: 'h1' }, containerId, 'inside')
    const s = useBuilderStore.getState()
    expect(s.nodes[containerId].children).toEqual(['el2'])
    expect(s.nodes.el2.tag).toBe('h1')
    expect(s.nodes.el2.isContainer).toBe(false)
  })

  it('undoes and redoes actions', () => {
    const store = useBuilderStore.getState()
    store.addFromLibrary({ defId: 'hero', variantId: 'centered' }, null, 'root')
    store.addFromLibrary({ defId: 'cta', variantId: 'centered' }, null, 'root')
    expect(useBuilderStore.getState().rootIds).toEqual(['el1', 'el2'])

    useBuilderStore.getState().undo()
    expect(useBuilderStore.getState().rootIds).toEqual(['el1'])
    expect(useBuilderStore.getState().future).toHaveLength(1)

    useBuilderStore.getState().redo()
    expect(useBuilderStore.getState().rootIds).toEqual(['el1', 'el2'])
  })

  it('duplicates, moves and deletes nodes with history', () => {
    const store = useBuilderStore.getState()
    store.addFromLibrary({ defId: 'hero', variantId: 'centered' }, null, 'root')
    store.addFromLibrary({ defId: 'cta', variantId: 'centered' }, null, 'root')

    const cloneId = useBuilderStore.getState().duplicateNode('el1')
    expect(useBuilderStore.getState().rootIds).toEqual(['el1', cloneId, 'el2'])

    useBuilderStore.getState().moveSibling(cloneId, 1)
    expect(useBuilderStore.getState().rootIds).toEqual(['el1', 'el2', cloneId])

    useBuilderStore.getState().deleteNode('el2')
    const s = useBuilderStore.getState()
    expect(s.rootIds).toEqual(['el1', cloneId])
    expect(s.nodes.el2).toBeUndefined()
  })

  it('switches block variants and toggles classes', () => {
    useBuilderStore.getState().addFromLibrary({ defId: 'hero', variantId: 'centered' }, null, 'root')
    useBuilderStore.getState().setVariant('el1', 'gradient')
    expect(useBuilderStore.getState().nodes.el1.variantId).toBe('gradient')
    expect(useBuilderStore.getState().nodes.el1.label).toBe('Hero · Gradient')

    useBuilderStore.getState().toggleClass('el1', 'bg-slate-900', 'bg-color')
    useBuilderStore.getState().toggleClass('el1', 'py-8', 'py')
    const classes = useBuilderStore.getState().nodes.el1.classes
    expect(classes).toContain('bg-slate-900')
    expect(classes).toContain('py-8')

    useBuilderStore.getState().toggleClass('el1', 'bg-red-500', 'bg-color')
    expect(useBuilderStore.getState().nodes.el1.classes).not.toContain('bg-slate-900')
    expect(useBuilderStore.getState().nodes.el1.classes).toContain('bg-red-500')
  })

  it('coalesces transient edits into a single undo step', () => {
    useBuilderStore.getState().addFromLibrary({ defId: 'hero', variantId: 'centered' }, null, 'root')
    const before = useBuilderStore.getState().past.length

    useBuilderStore.getState().updateNode('el1', { classes: 'py-4' }, { transient: true })
    useBuilderStore.getState().updateNode('el1', { classes: 'py-8' }, { transient: true })
    useBuilderStore.getState().updateNode('el1', { classes: 'py-12' }, { transient: true })
    expect(useBuilderStore.getState().past.length).toBe(before)

    useBuilderStore.getState().commitTransient()
    expect(useBuilderStore.getState().past.length).toBe(before + 1)
    expect(useBuilderStore.getState().nodes.el1.classes).toBe('py-12')

    useBuilderStore.getState().undo()
    expect(useBuilderStore.getState().nodes.el1.classes).not.toBe('py-12')
  })

  it('clears the canvas and can undo the clear', () => {
    useBuilderStore.getState().addFromLibrary({ defId: 'hero', variantId: 'centered' }, null, 'root')
    useBuilderStore.getState().clearCanvas()
    expect(useBuilderStore.getState().rootIds).toEqual([])
    useBuilderStore.getState().undo()
    expect(useBuilderStore.getState().rootIds).toEqual(['el1'])
  })

  it('updates page settings and keeps them in history', () => {
    useBuilderStore.getState().setPage({ title: 'Launch', bodyFont: 'poppins' })
    expect(useBuilderStore.getState().page).toEqual({ title: 'Launch', bodyFont: 'poppins' })
    useBuilderStore.getState().undo()
    expect(useBuilderStore.getState().page.title).toBe('My Page')
  })
})
