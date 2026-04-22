import { useEffect, useState } from 'react'
import { listPieces, assessedValue } from '../lib/db'
import { downloadCSV, piecesToCSV } from '../lib/csv'
import { supabase } from '../lib/supabase'

export default function Settings () {
  const [pieces, setPieces] = useState([])
  const [email, setEmail] = useState('')

  useEffect(() => {
    listPieces().then(setPieces).catch(() => {})
    supabase.auth.getUser().then(({ data }) => setEmail(data?.user?.email || ''))
  }, [])

  const totalValue = pieces.reduce((s, p) => {
    const v = assessedValue(p); return s + (v != null ? v * (p.quantity ?? 1) : 0)
  }, 0)
  const totalQty = pieces.reduce((s, p) => s + (p.quantity ?? 0), 0)
  const withValue = pieces.filter((p) => assessedValue(p) != null).length
  const byColor = groupCount(pieces, 'color')
  const byType = groupCount(pieces, 'dish_type')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Settings</h1>
        <p className="text-sm text-slate-500">Signed in as {email}</p>
      </div>

      <section>
        <h2 className="label mb-1">Data export</h2>
        <button
          className="btn"
          onClick={() => {
            const ts = new Date().toISOString().slice(0, 10)
            downloadCSV(`fiestaware-collection-${ts}.csv`, piecesToCSV(pieces))
          }}
        >Export full collection as CSV</button>
        <p className="text-xs text-slate-500 mt-1">Use this for appraisers or insurance records.</p>
      </section>

      <section>
        <h2 className="label mb-1">Collection at a glance</h2>
        <div className="card p-3 grid gap-2 sm:grid-cols-4 text-sm">
          <Stat label="Pieces (rows)" value={pieces.length} />
          <Stat label="Total quantity" value={totalQty} />
          <Stat label="Pieces w/ known value" value={`${withValue} / ${pieces.length}`} />
          <Stat label="Aggregate assessed $" value={`$${totalValue.toFixed(2)}`} />
        </div>
      </section>

      <section>
        <h2 className="label mb-1">By color</h2>
        <BreakdownList rows={byColor} />
      </section>

      <section>
        <h2 className="label mb-1">By dish type</h2>
        <BreakdownList rows={byType} />
      </section>

      <section>
        <h2 className="label mb-1">Coming in Phase 2</h2>
        <ul className="text-sm list-disc pl-5 text-slate-500 space-y-1">
          <li>Price history charts on each piece.</li>
          <li>Richer aggregate dashboard (filters, breakdowns by era, retired, flag-to-sell).</li>
          <li>Claude photo autofill: send the photo to a server-side proxy that holds the Anthropic key; suggested values pre-fill the Add form for you to approve.</li>
        </ul>
      </section>
    </div>
  )
}

function Stat ({ label, value }) {
  return (
    <div>
      <div className="text-xs text-slate-500">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  )
}

function BreakdownList ({ rows }) {
  if (rows.length === 0) return <p className="text-sm text-slate-500">No data yet.</p>
  return (
    <ul className="card p-2 text-sm divide-y divide-slate-100 dark:divide-slate-800">
      {rows.map(([k, v]) => (
        <li key={k || '∅'} className="flex items-center justify-between px-2 py-1.5">
          <span>{k || <span className="text-slate-400">(unset)</span>}</span>
          <span className="tabular-nums text-slate-500">{v}</span>
        </li>
      ))}
    </ul>
  )
}

function groupCount (rows, key) {
  const map = new Map()
  for (const r of rows) {
    const k = r[key] || ''
    map.set(k, (map.get(k) || 0) + (r.quantity ?? 1))
  }
  return [...map.entries()].sort((a, b) => b[1] - a[1])
}
