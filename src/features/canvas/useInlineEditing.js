import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useBuilderStore } from '@/store/builderStore'
import { findTextTarget, isElementTextEditable, MULTILINE_TAGS } from '@/lib/textTargets'

export const CanvasEditingContext = createContext({
  editing: null,
  beginElementEdit: () => {},
  beginBlockEdit: () => {},
})

export function useCanvasEditing() {
  return useContext(CanvasEditingContext)
}

function focusEnd(el) {
  el.focus()
  try {
    const range = document.createRange()
    range.selectNodeContents(el)
    range.collapse(false)
    const sel = window.getSelection()
    sel.removeAllRanges()
    sel.addRange(range)
  } catch {
    /* ignore selection errors */
  }
}

function makeKeyHandler(tag, finish) {
  return (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      finish(false)
      return
    }
    if (e.key === 'Enter' && !e.shiftKey && !MULTILINE_TAGS.has(tag)) {
      e.preventDefault()
      e.stopPropagation()
      finish(true)
      return
    }
    e.stopPropagation()
  }
}

export function useInlineEditing() {
  const [editing, setEditing] = useState(null)
  const sessionRef = useRef(null)

  const endSession = useCallback((commit) => {
    const session = sessionRef.current
    if (!session) return
    sessionRef.current = null
    session.finish(commit)
  }, [])

  const beginElementEdit = useCallback(
    (nodeId, domEl) => {
      endSession(true)
      const store = useBuilderStore.getState()
      const node = store.nodes[nodeId]
      if (!node || !domEl || !isElementTextEditable(node)) return

      const original = node.content ?? ''
      let done = false

      const finish = (commit) => {
        if (done) return
        done = true
        domEl.removeEventListener('keydown', onKeyDown)
        domEl.removeEventListener('blur', onBlur)
        domEl.removeAttribute('contenteditable')
        if (commit) {
          const newText = domEl.innerText
          if (newText !== original) {
            useBuilderStore.getState().updateNode(nodeId, { content: newText })
          }
        } else {
          domEl.textContent = original
        }
        if (sessionRef.current && sessionRef.current.nodeId === nodeId) sessionRef.current = null
        setEditing(null)
      }

      const onKeyDown = makeKeyHandler(node.tag, finish)
      const onBlur = () => finish(true)

      sessionRef.current = { nodeId, finish }
      domEl.setAttribute('contenteditable', 'true')
      domEl.addEventListener('keydown', onKeyDown)
      domEl.addEventListener('blur', onBlur)
      setEditing({ nodeId, mode: 'element' })
      focusEnd(domEl)
      useBuilderStore.getState().selectNode(nodeId)
    },
    [endSession],
  )

  const beginBlockEdit = useCallback(
    (nodeId, wrapperEl, targetEl) => {
      endSession(true)
      const store = useBuilderStore.getState()
      const node = store.nodes[nodeId]
      if (!node || node.kind !== 'block' || !wrapperEl || !targetEl) return
      const resolvedTarget = targetEl || findTextTarget(wrapperEl, wrapperEl)
      if (!resolvedTarget) return

      const originalHtml = node.html ?? ''
      const tag = resolvedTarget.tagName.toLowerCase()
      let done = false

      const finish = (commit) => {
        if (done) return
        done = true
        resolvedTarget.removeEventListener('keydown', onKeyDown)
        resolvedTarget.removeEventListener('blur', onBlur)
        resolvedTarget.removeAttribute('contenteditable')
        resolvedTarget.classList.remove('bld-editing-inner')
        if (commit) {
          const newHtml = wrapperEl.innerHTML
          if (newHtml !== originalHtml) {
            useBuilderStore.getState().updateNode(nodeId, { html: newHtml })
          }
        } else {
          wrapperEl.innerHTML = originalHtml
        }
        if (sessionRef.current && sessionRef.current.nodeId === nodeId) sessionRef.current = null
        setEditing(null)
      }

      const onKeyDown = makeKeyHandler(tag, finish)
      const onBlur = () => finish(true)

      sessionRef.current = { nodeId, finish }
      resolvedTarget.setAttribute('contenteditable', 'true')
      resolvedTarget.classList.add('bld-editing-inner')
      resolvedTarget.addEventListener('keydown', onKeyDown)
      resolvedTarget.addEventListener('blur', onBlur)
      setEditing({ nodeId, mode: 'block' })
      focusEnd(resolvedTarget)
      useBuilderStore.getState().selectNode(nodeId)
    },
    [endSession],
  )

  const editingNodeExists = useBuilderStore((s) => (editing ? !!s.nodes[editing.nodeId] : true))

  useEffect(() => {
    if (editing && !editingNodeExists) endSession(false)
  }, [editing, editingNodeExists, endSession])

  useEffect(() => {
    return () => {
      endSession(false)
    }
  }, [endSession])

  return { editing, beginElementEdit, beginBlockEdit }
}
