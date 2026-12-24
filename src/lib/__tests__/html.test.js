import { describe, it, expect } from 'vitest'
import {
  escHtml,
  escAttr,
  serializeNode,
  serializeDocument,
  generateFullHTML,
  slugifyTitle,
} from '@/lib/html'
import { RUNTIME_JS } from '@/lib/exportRuntime'

function sampleDoc() {
  const nodes = {
    root: {
      id: 'root',
      kind: 'element',
      tag: 'section',
      label: 'Section',
      classes: 'py-16 font-poppins',
      attrs: { id: 'hero', 'data-x': '1' },
      isContainer: true,
      children: ['title', 'img', 'blk'],
    },
    title: {
      id: 'title',
      kind: 'element',
      tag: 'h1',
      label: 'Heading',
      classes: 'text-4xl font-bold',
      attrs: {},
      content: 'Hello <world> & "friends"',
      isContainer: false,
      children: [],
    },
    img: {
      id: 'img',
      kind: 'element',
      tag: 'img',
      label: 'Image',
      classes: 'w-full',
      attrs: { src: 'https://example.com/a.png', alt: 'A "picture"', style: 'opacity: .9' },
      isSelfClosing: true,
      children: [],
    },
    blk: {
      id: 'blk',
      kind: 'block',
      label: 'Hero',
      classes: 'my-block',
      attrs: {},
      html: '<section class="bg-slate-900 p-8"><h2>Block title</h2></section>',
    },
    raw: {
      id: 'raw',
      kind: 'element',
      tag: 'div',
      label: 'Raw',
      classes: '',
      attrs: {},
      content: '<span>raw</span>',
      rawContent: true,
      isContainer: false,
      children: [],
    },
  }
  return { nodes, rootIds: ['root', 'raw'], page: { title: 'My <Page>', bodyFont: 'poppins' } }
}

describe('html serializer', () => {
  it('escapes html and attributes', () => {
    expect(escHtml('<a & b>')).toBe('&lt;a &amp; b&gt;')
    expect(escAttr('say "hi" & go')).toBe('say &quot;hi&quot; &amp; go')
  })

  it('serializes nested elements, attributes, escaping and blocks', () => {
    const doc = sampleDoc()
    const out = serializeNode(doc.nodes.root, doc.nodes, 0)
    expect(out).toContain('<section id="hero" class="py-16 font-poppins" data-x="1">')
    expect(out).toContain('Hello &lt;world&gt; &amp; "friends"')
    expect(out).toContain('<img class="w-full" src="https://example.com/a.png" alt="A &quot;picture&quot;" style="opacity: .9">')
    expect(out).toContain('<div class="my-block">')
    expect(out).toContain('<section class="bg-slate-900 p-8"><h2>Block title</h2></section>')
  })

  it('serializes raw content elements and the full document', () => {
    const doc = sampleDoc()
    expect(serializeNode(doc.nodes.raw, doc.nodes, 0)).toBe('<div><span>raw</span></div>')

    const html = serializeDocument(doc)
    expect(html).toContain('<section id="hero"')
    expect(html).toContain('<div><span>raw</span></div>')
  })

  it('generates a full html document with Tailwind runtime, fonts and runtime script', () => {
    const doc = sampleDoc()
    const html = generateFullHTML(doc)

    expect(html.startsWith('<!DOCTYPE html>')).toBe(true)
    expect(html).toContain('<title>My &lt;Page&gt;</title>')
    expect(html).toContain('https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4')
    expect(html).toContain('font-poppins')
    expect(html).toContain('.font-poppins{font-family:')
    expect(html).toContain('fonts.googleapis.com/css2')
    expect(html).toContain('Poppins')
    expect(html).toContain('<body class="font-poppins antialiased bg-white text-slate-900">')
    expect(html).toContain(RUNTIME_JS.split('\n')[0].trim())
    expect(html).toContain('data-accordion-trigger')
  })

  it('falls back to the default body font for unknown tokens', () => {
    const html = generateFullHTML({
      nodes: {},
      rootIds: [],
      page: { title: 'Empty', bodyFont: 'not-a-font' },
    })
    expect(html).toContain('<body class="font-inter antialiased bg-white text-slate-900">')
    expect(html).not.toContain('data-bld-')
  })

  it('slugifies page titles for filenames', () => {
    expect(slugifyTitle('My Landing Page!')).toBe('my-landing-page')
    expect(slugifyTitle('   ')).toBe('page')
  })
})
