import { useCallback, useEffect, useRef } from 'react'
import { useDraggable } from '@dnd-kit/core'
import { useBuilderStore } from '@/store/builderStore'
import { useDragStore } from '@/store/dragStore'
import { isElementTextEditable, findTextTarget } from '@/lib/textTargets'
import { useCanvasEditing } from './useInlineEditing'

export default function CanvasNode({ id, depth = 0 }) {
  const node = useBuilderStore((s) => s.nodes[id])
  const selected = useBuilderStore((s) => s.selectedId === id)
  const dropPos = useDragStore((s) => (s.drop && s.drop.targetId === id ? s.drop.pos : null))
  const { editing, beginElementEdit, beginBlockEdit } = useCanvasEditing()

  const wrapperRef = useRef(null)
  const isEditingHere = !!editing && editing.nodeId === id

  const { listeners, setNodeRef, isDragging } = useDraggable({
    id,
    data: { source: 'canvas', nodeId: id, label: node?.label || 'Element', icon: node?.icon || 'Square' },
    disabled: isEditingHere,
  })

  const setRefs = useCallback(
    (el) => {
      wrapperRef.current = el
      setNodeRef(el)
    },
    [setNodeRef],
  )

  const inlineStyle = node?.attrs?.style || ''

  useEffect(() => {
    const el = wrapperRef.current
    if (!el) return
    if (inlineStyle) el.setAttribute('style', inlineStyle)
    else el.removeAttribute('style')
  }, [inlineStyle, node?.kind])

  if (!node) return null

  const attrs = node.attrs || {}
  const { style: _style, ...restAttrs } = attrs
  const editable = node.kind === 'element' && isElementTextEditable(node)

  const handleClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (isEditingHere) return
    const store = useBuilderStore.getState()
    store.selectNode(id)
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      store.setPanel('properties', true)
    }
  }

  const handleDoubleClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (isEditingHere || !wrapperRef.current) return
    if (node.kind === 'element') {
      if (editable) beginElementEdit(id, wrapperRef.current)
      return
    }
    const target = findTextTarget(e.target, wrapperRef.current)
    if (target) beginBlockEdit(id, wrapperRef.current, target)
  }

  const bldProps = {
    'data-bld-id': id,
    'data-bld-label': node.label,
    'data-bld-type': node.kind === 'block' ? 'block' : node.tag,
    'data-bld-editable': editable ? 'true' : undefined,
    'data-bld-container': node.isContainer ? 'true' : undefined,
    'data-bld-selected': selected ? 'true' : undefined,
    'data-bld-drop': dropPos || undefined,
    'data-bld-dragging': isDragging ? 'true' : undefined,
    'data-bld-editing': isEditingHere ? (editing.mode === 'element' ? 'true' : 'block') : undefined,
  }

  if (node.kind === 'block') {
    return (
      <div
        ref={setRefs}
        {...restAttrs}
        {...bldProps}
        {...listeners}
        className={node.classes || undefined}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        dangerouslySetInnerHTML={{ __html: node.html || '' }}
      />
    )
  }

  const Tag = node.tag
  const tagProps = {
    ...restAttrs,
    ...bldProps,
    ...listeners,
    className: node.classes || undefined,
    onClick: handleClick,
    onDoubleClick: handleDoubleClick,
  }

  if (node.isSelfClosing) {
    return <Tag ref={setRefs} {...tagProps} />
  }

  if (node.isContainer) {
    const children = (node.children || []).map((cid) => (
      <CanvasNode key={cid} id={cid} depth={depth + 1} />
    ))
    return (
      <Tag ref={setRefs} {...tagProps}>
        {children}
      </Tag>
    )
  }

  if (node.rawContent) {
    return (
      <Tag
        ref={setRefs}
        {...tagProps}
        dangerouslySetInnerHTML={{ __html: node.content || '' }}
      />
    )
  }

  return (
    <Tag ref={setRefs} {...tagProps}>
      {node.content || ''}
    </Tag>
  )
}
