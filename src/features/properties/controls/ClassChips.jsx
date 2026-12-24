import { useState } from 'react'
import { X } from 'lucide-react'
import { tokenizeClasses } from '@/lib/classTools'

export default function ClassChips({ classes, onAdd, onRemove }) {
  const [draft, setDraft] = useState('')
  const tokens = tokenizeClasses(classes)

  const submit = () => {
    const value = draft.trim().replace(/^\./, '')
    if (!value) return
    onAdd(value)
    setDraft('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',' || e.key === ' ') {
      if (e.key === ' ' && !draft.trim()) return
      e.preventDefault()
      submit()
      return
    }
    if (e.key === 'Backspace' && !draft && tokens.length) {
      onRemove(tokens[tokens.length - 1])
    }
  }

  return (
    <div className="flex min-h-[38px] flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1.5 transition focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100">
      {tokens.map((token) => (
        <span
          key={token}
          className="inline-flex items-center gap-1 rounded bg-sky-50 px-1.5 py-0.5 font-mono text-[10px] text-sky-700"
        >
          {token}
          <button
            type="button"
            aria-label={`Remove ${token}`}
            onClick={() => onRemove(token)}
            className="opacity-60 transition hover:opacity-100"
          >
            <X className="h-2.5 w-2.5" />
          </button>
        </span>
      ))}
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => {
          if (draft.trim()) submit()
        }}
        placeholder={tokens.length ? 'add class…' : 'type a class and press Enter'}
        className="min-w-[80px] flex-1 bg-transparent px-1 font-mono text-[11px] outline-none placeholder:text-slate-400"
      />
    </div>
  )
}
