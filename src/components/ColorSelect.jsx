import { useMemo, useState } from 'react'
import { FIESTA_COLORS, hexFor } from '../lib/fiestaColors'
import ColorSwatch from './ColorSwatch.jsx'

// A searchable color picker. Since there are ~50 colors and many sound
// alike, filtering helps a lot. `value` is the color *name* (string).
export default function ColorSelect ({ value, onChange, placeholder = 'Select a color…' }) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase()
    if (!needle) return FIESTA_COLORS
    return FIESTA_COLORS.filter((c) => c.name.toLowerCase().includes(needle))
  }, [q])

  return (
    <div className="relative">
      <button
        type="button"
        className="input text-left flex items-center gap-2"
        onClick={() => setOpen((o) => !o)}
      >
        {value ? <ColorSwatch name={value} /> : null}
        <span className={value ? '' : 'text-slate-400'}>{value || placeholder}</span>
        <span className="ml-auto text-slate-400">▾</span>
      </button>
      {open && (
        <div className="absolute z-20 mt-1 w-full rounded-md border border-slate-300 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900">
          <div className="p-2 border-b border-slate-200 dark:border-slate-800">
            <input
              autoFocus
              className="input"
              placeholder="Search colors…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <ul className="max-h-64 overflow-auto text-sm">
            {value && (
              <li>
                <button
                  type="button"
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
                  onClick={() => { onChange(null); setOpen(false); setQ('') }}
                >
                  ✕ Clear
                </button>
              </li>
            )}
            {filtered.map((c) => (
              <li key={c.name}>
                <button
                  type="button"
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2"
                  onClick={() => { onChange(c.name); setOpen(false); setQ('') }}
                >
                  <span
                    className="inline-block h-4 w-4 rounded-full border border-slate-300 dark:border-slate-700"
                    style={{ backgroundColor: hexFor(c.name) }}
                  />
                  <span>{c.name}</span>
                  <span className="ml-auto text-xs text-slate-400">
                    {c.era === 'vintage' ? 'Vintage' : 'Post-86'}
                  </span>
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-3 py-2 text-slate-500 text-xs">No match</li>
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
