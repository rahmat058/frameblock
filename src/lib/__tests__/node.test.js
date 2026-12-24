import { describe, it, expect } from 'vitest'
import {
  findParent,
  getSiblings,
  getAncestors,
  isDescendant,
  insertNode,
  removeFromParent,
  deleteNode,
  duplicateNode,
  moveNode,
  moveSibling,
  computeDropPos,
  getNodePath,
  countNodes,
  subtreeIds,
} from '@/lib/node'

function makeDoc() {
  const nodes = {
    a: { id: 'a', kind: 'element', tag: 'div', label: 'A', isContainer: true, children: ['b', 'c'], classes: '' },
    b: { id: 'b', kind: 'element', tag: 'h1', label: 'B', isContainer: false, children: [], classes: '' },
    c: { id: 'c', kind: 'element', tag: 'div', label: 'C', isContainer: true, children: ['d'], classes: '' },
    d: { id: 'd', kind: 'element', tag: 'p', label: 'D', isContainer: false, children: [], classes: '' },
    blk: { id: 'blk', kind: 'block', label: 'Hero', html: '<section></section>', classes: '' },
  }
  return { nodes, rootIds: ['a', 'blk'] }
}

function allocator(doc) {
  let n = 500
  return () => {
    n += 1
    const id = `x${n}`
    doc.nodes[id] = { id, kind: 'element', tag: 'div', label: 'New', isContainer: true, children: [], classes: '' }
    return id
  }
}

describe('node tree helpers', () => {
  it('finds parents, siblings and ancestors', () => {
    const doc = makeDoc()
    expect(findParent(doc, 'd')).toBe('c')
    expect(findParent(doc, 'a')).toBe(null)
    expect(getSiblings(doc, 'b')).toEqual(['b', 'c'])
    expect(getSiblings(doc, 'blk')).toEqual(['a', 'blk'])
    expect(getAncestors(doc, 'd').map((n) => n.id)).toEqual(['a', 'c'])
  })

  it('detects descendants', () => {
    const doc = makeDoc()
    expect(isDescendant(doc, 'a', 'd')).toBe(true)
    expect(isDescendant(doc, 'a', 'blk')).toBe(false)
    expect(isDescendant(doc, 'c', 'c')).toBe(false)
  })

  it('inserts before, after, inside and at root', () => {
    const doc = makeDoc()
    const alloc = allocator(doc)
    const x1 = alloc()
    insertNode(doc, x1, 'b', 'before')
    expect(doc.nodes.a.children).toEqual([x1, 'b', 'c'])

    const x2 = alloc()
    insertNode(doc, x2, 'b', 'after')
    expect(doc.nodes.a.children).toEqual([x1, 'b', x2, 'c'])

    const x3 = alloc()
    insertNode(doc, x3, 'c', 'inside')
    expect(doc.nodes.c.children).toEqual(['d', x3])

    const x4 = alloc()
    insertNode(doc, x4, null, 'root')
    expect(doc.rootIds).toEqual(['a', 'blk', x4])
  })

  it('falls back to after for inside on non-containers and blocks', () => {
    const doc = makeDoc()
    const alloc = allocator(doc)
    const x1 = alloc()
    insertNode(doc, x1, 'blk', 'inside')
    expect(doc.rootIds).toEqual(['a', 'blk', x1])

    const x2 = alloc()
    insertNode(doc, x2, 'b', 'inside')
    expect(doc.nodes.a.children).toEqual(['b', x2, 'c'])
  })

  it('removes and deletes branches', () => {
    const doc = makeDoc()
    removeFromParent(doc, 'c')
    expect(doc.nodes.a.children).toEqual(['b'])
    expect(doc.rootIds).toEqual(['a', 'blk'])

    const doc2 = makeDoc()
    const ids = subtreeIds(doc2, 'c')
    expect(ids).toEqual(['c', 'd'])
    deleteNode(doc2, 'c')
    expect(doc2.nodes.c).toBeUndefined()
    expect(doc2.nodes.d).toBeUndefined()
    expect(doc2.nodes.a.children).toEqual(['b'])
    expect(countNodes(doc2.nodes)).toBe(3)
  })

  it('duplicates subtrees with fresh ids right after the original', () => {
    const doc = makeDoc()
    const alloc = allocator(doc)
    const cloneId = duplicateNode(doc, 'c', alloc)
    expect(cloneId).not.toBe('c')
    expect(doc.nodes.a.children).toEqual(['b', 'c', cloneId])
    const clone = doc.nodes[cloneId]
    expect(clone.children).toHaveLength(1)
    expect(clone.children[0]).not.toBe('d')
    expect(doc.nodes[clone.children[0]].label).toBe('D')
  })

  it('moves nodes and guards against self or descendant targets', () => {
    const doc = makeDoc()
    expect(moveNode(doc, 'b', 'a', 'inside')).toBe(true)
    expect(doc.nodes.a.children).toEqual(['c', 'b'])

    expect(moveNode(doc, 'a', 'a', 'inside')).toBe(false)
    expect(moveNode(doc, 'a', 'd', 'after')).toBe(false)
    expect(moveNode(doc, 'a', 'c', 'inside')).toBe(false)
    expect(moveNode(doc, 'a', 'd', 'inside')).toBe(false)
    expect(doc.rootIds).toEqual(['a', 'blk'])
  })

  it('moves siblings within bounds', () => {
    const doc = makeDoc()
    expect(moveSibling(doc, 'first', -1)).toBe(false)
    expect(moveSibling(doc, 'b', -1)).toBe(false)
    expect(moveSibling(doc, 'b', 1)).toBe(true)
    expect(doc.nodes.a.children).toEqual(['c', 'b'])
    expect(moveSibling(doc, 'b', 1)).toBe(false)
    expect(moveSibling(doc, 'blk', -1)).toBe(true)
    expect(doc.rootIds).toEqual(['blk', 'a'])
  })

  it('computes drop positions from pointer Y', () => {
    const rect = { top: 100, height: 100 }
    expect(computeDropPos(rect, 110, true)).toBe('before')
    expect(computeDropPos(rect, 150, true)).toBe('inside')
    expect(computeDropPos(rect, 190, false)).toBe('after')
    expect(computeDropPos(rect, 110, false)).toBe('before')
  })

  it('builds readable node paths', () => {
    const doc = makeDoc()
    expect(getNodePath(doc, 'd')).toEqual(['A', 'C', 'D'])
    expect(getNodePath(doc, 'missing')).toEqual([])
  })
})
