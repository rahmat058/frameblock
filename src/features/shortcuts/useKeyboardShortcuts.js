import { useEffect } from 'react'
import { useBuilderStore } from '@/store/builderStore'
import { useDragStore } from '@/store/dragStore'

function isEditableTarget(el) {
  if (!el) return false
  const tag = el.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true
  return !!el.isContentEditable
}

export function useKeyboardShortcuts() {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (isEditableTarget(document.activeElement)) return
      const store = useBuilderStore.getState()
      const mod = e.ctrlKey || e.metaKey
      const key = e.key.toLowerCase()

      if (mod && key === 'z') {
        if (useDragStore.getState().active) return
        e.preventDefault()
        if (e.shiftKey) store.redo()
        else store.undo()
        return
      }
      if (mod && key === 'y') {
        if (useDragStore.getState().active) return
        e.preventDefault()
        store.redo()
        return
      }
      if (mod && key === 'd') {
        if (!store.selectedId || useDragStore.getState().active) return
        e.preventDefault()
        store.duplicateNode(store.selectedId)
        return
      }
      if ((e.key === 'Delete' || e.key === 'Backspace') && store.selectedId) {
        if (useDragStore.getState().active) return
        e.preventDefault()
        store.deleteNode(store.selectedId)
        return
      }
      if (e.key === 'Escape') {
        if (store.previewOpen) {
          store.closePreview()
          return
        }
        if (store.settingsOpen) {
          store.closeSettings()
          return
        }
        store.deselect()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])
}
