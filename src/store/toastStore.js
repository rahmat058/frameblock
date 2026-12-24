import { create } from 'zustand'

let toastSeq = 0

export const useToastStore = create((set) => ({
  toasts: [],
  push: (message, tone = 'info') => {
    const id = ++toastSeq
    set((s) => ({ toasts: [...s.toasts, { id, message, tone }] }))
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }))
    }, 2800)
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}))

export function toast(message, tone = 'info') {
  useToastStore.getState().push(message, tone)
}
