import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { assessedValue, listPieces } from '../lib/db'
import PieceCard from '../components/PieceCard.jsx'
import FilterBar from '../components/FilterBar.jsx'
import { downloadCSV, piecesToCSV } from '../lib/csv'

const DEFAULT_FILTERS = {
  q: '', color: '', dishType: '', era: '', valued: '', flag: '', sort: 'recent'
}

export default function Collection () {
  const [pieces, setPieces] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState(null)
  const [filters, setFilters] = useState(DEFAULT_FILTERS)

  useEffect(() => {
    let alive = true
    listPieces().then((p) => { if (alive) { setPieces(p); setLoading(false) } }).catch((e) => { setErr(e.message); setLoading(false) })
    return () => { alive = false }
  }, [])

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase()
    let rows = pieces.filter((p) => {
      if (q) {
        const hay = [p.name, p.memories, p.markings, p.location, p.acquisition_source].join(' ').toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (filters.color && p.color !== filters.color) return false
      if (filters.dishType && p.dish_type !== filters.dishType) return false
      if (filters.era && p.era !== filters.era) return false
      if (filters.flag === 'sell' && !p.flag_to_sell) return false
      if (filters.flag === 'retired' && !p.is_retired) return false
      if (filters.flag === 'limited' && !p.is_limited_edition) return false
      const v = assessedValue(p)
      if (filters.valued === 'with' && v == null) return false
      if (filters.valued === 'without' && v != null) return false
      return true
    })
    rows = rows.slice()
    switch (filters.sort) {
      case 'name': rows.sort((a, b) => a.name.localeCompare(b.name)); break
      case 'value_desc': rows.sort((a, b) => (assessedValue(b) ?? -1) - (assessedValue(a) ?? -1)); break
      case 'value_asc':  rows.sort((a, b) => (assessedValue(a) ?? Infinity) - (assessedValue(b) ?? Infinity)); break
      case 'qty_desc':   rows.sort((a, b) => (b.quantity ?? 0) - (a.quantity ?? 0)); break
      default: rows.sort((a, b) => (b.created_at || '').localeCompare(a.created_at || ''))
    }
    return rows
  }, [pieces, filters])

  const totals = useMemo(() => {
    let v = 0
    for (const p of filtered) {
      const av = assessedValue(p)
      if (av != null) v += av * (p.quantity ?? 1)
    }
    return { shown: filtered.length, total: pieces.length, value: v }
  }, [filtered, pieces])

  function exportCSV () {
    const csv = piecesToCSV(pieces)
    const ts = new Date().toISOString().slice(0, 10)
    downloadCSV(`fiestaware-collection-${ts}.csv`, csv)
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-semibold">Collection</h1>
        <div className="ml-auto flex gap-2">
          <button className="btn" onClick={exportCSV}>Export CSV</button>
          <Link to="/add" className="btn-primary">Add piece</Link>
        </div>
      </div>

      <FilterBar filters={filters} onChange={setFilters} totals={totals} />

      {err && <p className="text-sm text-red-600">{err}</p>}
      {loading
        ? <p className="text-sm text-slate-500">Loading collection…</p>
        : filtered.length === 0
          ? <p className="text-sm text-slate-500">
              {pieces.length === 0
                ? <>No pieces yet. <Link className="underline" to="/add">Add your first one</Link>.</>
                : 'No pieces match these filters.'}
            </p>
          : <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
              {filtered.map((p) => <PieceCard key={p.id} piece={p} />)}
            </div>}
    </div>
  )
}
