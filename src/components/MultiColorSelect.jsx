import { useState } from 'react'
import ColorSelect from './ColorSelect.jsx'
import ColorSwatch from './ColorSwatch.jsx'

export default function MultiColorSelect ({ values = [], onChange }) {
  const [draft, setDraft] = useState(null)

  function add (name) {
    if (!name) return
    if (values.includes(name)) return
    onChange([...values, name])
    setDraft(null)
  }

  function remove (name) {
    onChange(values.filter((v) => v !== name))
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1.5">
        {values.length === 0 && (
          <span className="text-xs text-slate-500">No paired colors yet.</span>
        )}
        {values.map((v) => (
          <span key={v} className="chip">
            <ColorSwatch name={v} size={12} />
            {v}
            <button
              type="button"
              className="ml-1 text-slate-400 hover:text-red-500"
              onClick={() => remove(v)}
              aria-label={`Remove ${v}`}
            >✕</button>
          </span>
        ))}
      </div>
      <ColorSelect value={draft} onChange={add} placeholder="Add a paired color…" />
    </div>
  )
}
