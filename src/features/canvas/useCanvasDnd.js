import { useMemo } from 'react'
import { MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core'
import { useBuilderStore } from '@/store/builderStore'
import { useDragStore } from '@/store/dragStore'
import { computeDropPos, isDescendant } from '@/lib/node'

const noCollisions = () => []

function getPointer(activatorEvent, delta) {
  let x = 0
  let y = 0
  if (activatorEvent) {
    if (activatorEvent.touches && activatorEvent.touches.length) {
      x = activatorEvent.touches[0].clientX
      y = activatorEvent.touches[0].clientY
    } else if (activatorEvent.changedTouches && activatorEvent.changedTouches.length) {
      x = activatorEvent.changedTouches[0].clientX
      y = activatorEvent.changedTouches[0].clientY
    } else if (typeof activatorEvent.clientX === 'number') {
      x = activatorEvent.clientX
      y = activatorEvent.clientY
    }
  }
  return { x: x + (delta?.x || 0), y: y + (delta?.y || 0) }
}

export function useCanvasDnd() {
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 8 } }),
  )

  const handlers = useMemo(
    () => ({
      collisionDetection: noCollisions,

      onDragStart(event) {
        const data = event.active?.data?.current
        if (!data) return
        useDragStore.getState().setActive({ ...data, dragId: event.active.id })
        useDragStore.getState().setDrop(null)
      },

      onDragMove(event) {
        const drag = useDragStore.getState().active
        if (!drag) return
        const { x, y } = getPointer(event.activatorEvent, event.delta)
        const store = useBuilderStore.getState()
        const under = document.elementFromPoint(x, y)
        const canvasEl = under && under.closest ? under.closest('[data-bld-canvas]') : null
        if (!canvasEl) {
          if (useDragStore.getState().drop !== null) useDragStore.getState().setDrop(null)
          return
        }

        // Gentle auto-scroll when dragging near the canvas edges
        const scroller = canvasEl.closest('[data-bld-scroll]')
        if (scroller) {
          const sr = scroller.getBoundingClientRect()
          if (y < sr.top + 64) scroller.scrollBy({ top: -18 })
          else if (y > sr.bottom - 64) scroller.scrollBy({ top: 18 })
        }

        const nodeEl = under.closest('[data-bld-id]')
        if (!nodeEl) {
          useDragStore.getState().setDrop({ targetId: null, pos: 'root' })
          return
        }

        const targetId = nodeEl.getAttribute('data-bld-id')
        const doc = { nodes: store.nodes, rootIds: store.rootIds }

        if (drag.source === 'canvas') {
          if (targetId === drag.nodeId || isDescendant(doc, drag.nodeId, targetId)) {
            if (useDragStore.getState().drop !== null) useDragStore.getState().setDrop(null)
            return
          }
        }

        const targetNode = store.nodes[targetId]
        if (!targetNode) {
          if (useDragStore.getState().drop !== null) useDragStore.getState().setDrop(null)
          return
        }

        const canContain = targetNode.kind === 'element' && !!targetNode.isContainer
        const rect = nodeEl.getBoundingClientRect()
        const pos = computeDropPos(rect, y, canContain)
        const prev = useDragStore.getState().drop
        if (!prev || prev.targetId !== targetId || prev.pos !== pos) {
          useDragStore.getState().setDrop({ targetId, pos })
        }
      },

      onDragEnd(event) {
        const drag = useDragStore.getState().active
        const drop = useDragStore.getState().drop
        if (drag && drop) {
          const store = useBuilderStore.getState()
          if (drag.source === 'palette') {
            store.addFromLibrary(
              { defId: drag.defId, variantId: drag.variantId },
              drop.targetId,
              drop.pos,
            )
          } else if (drag.source === 'canvas') {
            store.moveNode(drag.nodeId, drop.targetId, drop.pos)
          }
        }
        void event
        useDragStore.getState().endDrag()
      },

      onDragCancel() {
        useDragStore.getState().cancelDrag()
      },
    }),
    [],
  )

  return { sensors, ...handlers }
}
