import { useState } from 'react'

// Edits an array of { price, date, url, notes }.
export default function SoldPricesEditor ({ value = [], onChange }) {
  const [draft, setDraft] = useState({ price: '', date: '', url: '', notes: '' })

  function add () {
    if (!draft.price && !draft.url) return
    const entry = {
      price: draft.price ? Number(draft.price) : null,
      date: draft.date || null,
      url: draft.url || null,
      notes: draft.notes || null
    }
    onChange([...(value || []), entry])
    setDraft({ price: '', date: '', url: '', notes: '' })
  }

  function remove (i) {
    const next = value.slice()
    next.splice(i, 1)
    onChange(next)
  }

  function updateAt (i, patch) {
    const next = value.slice()
    next[i] = { ...next[i], ...patch }
    onChange(next)
  }

  const sorted = [...(value || [])]
    .map((e, i) => ({ ...e, _i: i }))
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))

  return (
    <div className="space-y-3">
      {sorted.length > 0 && (
        <ul className="space-y-2">
          {sorted.map((e) => (
            <li key={e._i} className="card p-2 text-sm">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <input
                  type="number" step="0.01" className="input" placeholder="Price"
                  value={e.price ?? ''} onChange={(ev) => updateAt(e._i, { price: ev.target.value === '' ? null : Number(ev.target.value) })}
                />
                <input
                  type="date" className="input"
                  value={e.date ?? ''} onChange={(ev) => updateAt(e._i, { date: ev.target.value || null })}
                />
                <input
                  type="url" className="input sm:col-span-2" placeholder="Source URL (optional)"
                  value={e.url ?? ''} onChange={(ev) => updateAt(e._i, { url: ev.target.value || null })}
                />
                <input
                  type="text" className="input sm:col-span-3" placeholder="Notes (optional)"
                  value={e.notes ?? ''} onChange={(ev) => updateAt(e._i, { notes: ev.target.value || null })}
                />
                <button type="button" className="btn-danger" onClick={() => remove(e._i)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="card p-2">
        <p className="label mb-1">Log a new sold price</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <input type="number" step="0.01" className="input" placeholder="Price" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} />
          <input type="date" className="input" value={draft.date} onChange={(e) => setDraft({ ...draft, date: e.target.value })} />
          <input type="url" className="input sm:col-span-2" placeholder="URL (eBay sold, etc.)" value={draft.url} onChange={(e) => setDraft({ ...draft, url: e.target.value })} />
          <input type="text" className="input sm:col-span-3" placeholder="Notes" value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} />
          <button type="button" className="btn-primary" onClick={add}>Add</button>
        </div>
      </div>
    </div>
  )
}
