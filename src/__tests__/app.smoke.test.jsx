// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, beforeAll, vi } from 'vitest'
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react'
import App from '@/App'
import { useBuilderStore } from '@/store/builderStore'

const resetStore = () => {
  useBuilderStore.setState({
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
  })
}

beforeAll(() => {
  window.matchMedia = vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
  Element.prototype.scrollIntoView = vi.fn()
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  if (!('innerText' in HTMLElement.prototype)) {
    Object.defineProperty(HTMLElement.prototype, 'innerText', {
      configurable: true,
      get() {
        return this.textContent
      },
      set(value) {
        this.textContent = value
      },
    })
  }
})

beforeEach(() => {
  resetStore()
})

afterEach(() => {
  cleanup()
})

describe('builder app smoke test', () => {
  it('renders the shell with toolbar, palette, canvas and properties', () => {
    render(<App />)
    expect(screen.getAllByText('Frameblock').length).toBeGreaterThanOrEqual(2)
    expect(screen.getByRole('complementary', { name: 'Component library' })).toBeTruthy()
    expect(screen.getByRole('complementary', { name: 'Properties' })).toBeTruthy()
    expect(screen.getByText('Start with a section')).toBeTruthy()
    expect(screen.getByText('0 elements')).toBeTruthy()
  })

  it('adds a section from the palette, switches variants and undoes', () => {
    render(<App />)
    const palette = screen.getByRole('complementary', { name: 'Component library' })
    expect(within(palette).getByRole('button', { name: 'Add Hero · Gradient' })).toBeTruthy()

    fireEvent.click(within(palette).getByRole('button', { name: 'Add Hero · Gradient' }))

    const state = useBuilderStore.getState()
    expect(state.rootIds).toEqual(['el1'])
    expect(state.selectedId).toBe('el1')
    expect(state.nodes.el1.variantId).toBe('gradient')

    const canvasNode = document.querySelector('[data-bld-id="el1"]')
    expect(canvasNode).toBeTruthy()
    expect(canvasNode.textContent).toContain('Turn ideas into polished pages today')
    expect(canvasNode.getAttribute('data-bld-selected')).toBe('true')
    expect(screen.getByText('1 element')).toBeTruthy()

    const props = screen.getByRole('complementary', { name: 'Properties' })
    const darkBtn = within(props).getByRole('button', { name: 'Dark' })
    fireEvent.click(darkBtn)
    expect(useBuilderStore.getState().nodes.el1.variantId).toBe('dark')
    expect(document.querySelector('[data-bld-id="el1"]').textContent).toContain(
      'Ship your next idea at light speed',
    )

    fireEvent.click(screen.getByRole('button', { name: 'Undo (Ctrl+Z)' }))
    expect(useBuilderStore.getState().nodes.el1.variantId).toBe('gradient')
    expect(screen.getByRole('button', { name: 'Redo (Ctrl+Y)' })).toBeTruthy()
  })

  it('searches the library, adds an element and edits its text inline', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Add Hero · Gradient' }))

    const search = screen.getByPlaceholderText(/Search \d+ demos/)
    fireEvent.change(search, { target: { value: 'heading 1' } })
    fireEvent.click(screen.getByRole('button', { name: 'Add Heading 1' }))

    const state = useBuilderStore.getState()
    expect(state.rootIds).toEqual(['el1', 'el2'])
    expect(state.nodes.el2.kind).toBe('element')
    expect(state.nodes.el2.tag).toBe('h1')
    expect(state.selectedId).toBe('el2')

    const heading = document.querySelector('[data-bld-id="el2"]')
    expect(heading.tagName).toBe('H1')
    expect(heading.textContent).toBe('Build pages that convert')

    fireEvent.doubleClick(heading)
    expect(heading.getAttribute('contenteditable')).toBe('true')
    heading.innerText = 'A brand new headline'
    fireEvent.blur(heading)
    expect(useBuilderStore.getState().nodes.el2.content).toBe('A brand new headline')
    expect(document.querySelector('[data-bld-id="el2"]').textContent).toBe('A brand new headline')
  })

  it('toggles typography classes from the properties panel', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Add Hero · Gradient' }))

    const props = screen.getByRole('complementary', { name: 'Properties' })
    const sizeBtn = props.querySelector('[title="text-2xl"]')
    expect(sizeBtn).toBeTruthy()
    fireEvent.click(sizeBtn)
    expect(useBuilderStore.getState().nodes.el1.classes).toContain('text-2xl')
  })

  it('deletes via keyboard and restores via undo', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Add Hero · Gradient' }))

    const search = screen.getByPlaceholderText(/Search \d+ demos/)
    fireEvent.change(search, { target: { value: 'cta' } })
    fireEvent.click(screen.getByRole('button', { name: 'Add CTA · Centered' }))
    expect(useBuilderStore.getState().rootIds).toEqual(['el1', 'el2'])

    fireEvent.keyDown(document, { key: 'Delete' })
    expect(useBuilderStore.getState().rootIds).toEqual(['el1'])

    fireEvent.click(screen.getByRole('button', { name: 'Undo (Ctrl+Z)' }))
    expect(useBuilderStore.getState().rootIds).toEqual(['el1', 'el2'])
  })

  it('opens the preview modal with generated html and closes it', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Add Hero · Gradient' }))
    fireEvent.click(screen.getByRole('button', { name: 'Preview' }))

    const frame = document.querySelector('iframe[title="Page preview"]')
    expect(frame).toBeTruthy()
    expect(frame.getAttribute('srcdoc')).toContain('@tailwindcss/browser@4')
    expect(frame.getAttribute('srcdoc')).toContain('<title>My Page</title>')
    expect(frame.getAttribute('srcdoc')).toContain('Turn ideas into polished pages today')

    fireEvent.click(screen.getByRole('button', { name: 'Close preview' }))
    expect(document.querySelector('iframe[title="Page preview"]')).toBeNull()
  })

  it('edits the page title in page settings', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Page settings' }))

    const dialog = screen.getByRole('dialog', { name: 'Page settings' })
    const input = within(dialog).getByLabelText('Page title')
    fireEvent.change(input, { target: { value: 'Launch Page' } })
    fireEvent.blur(input)
    expect(useBuilderStore.getState().page.title).toBe('Launch Page')

    fireEvent.click(within(dialog).getByRole('button', { name: 'Done' }))
    expect(screen.queryByRole('dialog', { name: 'Page settings' })).toBeNull()
  })

  it('clears the canvas after confirmation and shows the empty state', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Add Hero · Gradient' }))

    fireEvent.click(screen.getByRole('button', { name: 'Clear canvas' }))
    const dialog = screen.getByRole('dialog', { name: 'Clear the canvas?' })
    fireEvent.click(within(dialog).getByRole('button', { name: 'Clear canvas' }))

    expect(useBuilderStore.getState().rootIds).toEqual([])
    expect(screen.getByText('Start with a section')).toBeTruthy()
  })

  it('loads the starter page from the empty state', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Load starter page' }))
    expect(useBuilderStore.getState().rootIds.length).toBe(5)
    expect(useBuilderStore.getState().rootIds).toEqual(['el1', 'el2', 'el3', 'el4', 'el5'])
  })
})
