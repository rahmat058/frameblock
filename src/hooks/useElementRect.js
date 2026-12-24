import { useEffect, useState } from 'react'

export function useElementRect(id, ...revisions) {
  const [entry, setEntry] = useState({ id: null, rect: null })

  useEffect(() => {
    if (!id) return undefined
    let raf = 0
    const update = () => {
      raf = 0
      const el = document.querySelector(`[data-bld-id="${id}"]`)
      setEntry({ id, rect: el ? el.getBoundingClientRect() : null })
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('resize', schedule)
    window.addEventListener('scroll', schedule, true)
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('scroll', schedule, true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, ...revisions])

  return entry.id === id ? entry.rect : null
}
