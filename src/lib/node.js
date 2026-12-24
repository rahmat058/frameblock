export function findParent(doc, id) {
  for (const [pid, node] of Object.entries(doc.nodes)) {
    if (node.children && node.children.includes(id)) return pid
  }
  return null
}

export function getSiblings(doc, id) {
  const pid = findParent(doc, id)
  return pid ? doc.nodes[pid].children : doc.rootIds
}

export function getAncestors(doc, id) {
  const chain = []
  let cur = findParent(doc, id)
  while (cur) {
    chain.unshift(doc.nodes[cur])
    cur = findParent(doc, cur)
  }
  return chain
}

export function isDescendant(doc, ancestorId, checkId) {
  const node = doc.nodes[ancestorId]
  if (!node || !node.children) return false
  return node.children.some((cid) => cid === checkId || isDescendant(doc, cid, checkId))
}

export function removeFromParent(doc, id) {
  const pid = findParent(doc, id)
  if (pid) {
    const parent = doc.nodes[pid]
    parent.children = parent.children.filter((c) => c !== id)
  } else {
    doc.rootIds = doc.rootIds.filter((r) => r !== id)
  }
}

export function insertSibling(doc, id, refId, pos) {
  const pid = findParent(doc, refId)
  const list = pid ? doc.nodes[pid].children : doc.rootIds
  const idx = list.indexOf(refId)
  if (idx === -1) {
    list.push(id)
    return
  }
  list.splice(pos === 'before' ? idx : idx + 1, 0, id)
}

export function insertNode(doc, id, targetId, pos) {
  if (!targetId || pos === 'root' || !doc.nodes[targetId]) {
    doc.rootIds.push(id)
    return
  }
  if (pos === 'inside') {
    const target = doc.nodes[targetId]
    if (target && target.kind === 'element' && target.isContainer) {
      target.children = target.children || []
      target.children.push(id)
      return
    }
    insertSibling(doc, id, targetId, 'after')
    return
  }
  insertSibling(doc, id, targetId, pos === 'before' ? 'before' : 'after')
}

export function deleteBranch(doc, id) {
  const node = doc.nodes[id]
  if (!node) return
  ;(node.children || []).forEach((cid) => deleteBranch(doc, cid))
  delete doc.nodes[id]
}

export function deleteNode(doc, id) {
  removeFromParent(doc, id)
  deleteBranch(doc, id)
}

export function cloneBranch(doc, id, allocId) {
  const orig = doc.nodes[id]
  const newId = allocId()
  const copy = { ...structuredClone(orig), id: newId, children: [] }
  doc.nodes[newId] = copy
  ;(orig.children || []).forEach((cid) => {
    copy.children.push(cloneBranch(doc, cid, allocId))
  })
  return newId
}

export function duplicateNode(doc, id, allocId) {
  const cloneId = cloneBranch(doc, id, allocId)
  insertSibling(doc, cloneId, id, 'after')
  return cloneId
}

export function moveNode(doc, sourceId, targetId, pos) {
  if (!doc.nodes[sourceId]) return false
  if (sourceId === targetId) return false
  if (targetId && isDescendant(doc, sourceId, targetId)) return false
  removeFromParent(doc, sourceId)
  insertNode(doc, sourceId, targetId, pos)
  return true
}

export function moveSibling(doc, id, dir) {
  const list = getSiblings(doc, id)
  const idx = list.indexOf(id)
  if (idx === -1) return false
  const next = idx + dir
  if (next < 0 || next >= list.length) return false
  list.splice(idx, 1)
  list.splice(next, 0, id)
  return true
}

export function computeDropPos(rect, clientY, canContain) {
  const height = Math.max(1, rect.height)
  const rel = (clientY - rect.top) / height
  if (rel < 0.25) return 'before'
  if (rel > 0.75 || !canContain) return 'after'
  return 'inside'
}

export function getNodePath(doc, id) {
  if (!doc.nodes[id]) return []
  const chain = [...getAncestors(doc, id), doc.nodes[id]]
  return chain.map((n) => n.label || n.tag || 'Element')
}

export function subtreeIds(doc, id) {
  const out = []
  const visit = (nid) => {
    out.push(nid)
    const node = doc.nodes[nid]
    ;(node?.children || []).forEach(visit)
  }
  visit(id)
  return out
}

export function countNodes(nodes) {
  return Object.keys(nodes).length
}
