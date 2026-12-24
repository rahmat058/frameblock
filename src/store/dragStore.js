import { create } from 'zustand'

export const useDragStore = create((set) => ({
  active: null,
  drop: null,
  justDraggedAt: 0,
  setActive: (active) => set({ active }),
  setDrop: (drop) => set({ drop }),
  endDrag: () => set({ active: null, drop: null, justDraggedAt: Date.now() }),
  cancelDrag: () => set({ active: null, drop: null }),
}))
