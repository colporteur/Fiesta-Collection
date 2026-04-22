import { FIESTA_COLORS } from '../lib/fiestaColors'
import { DISH_TYPES } from '../lib/dishTypes'

export default function FilterBar ({ filters, onChange, totals }) {
  const set = (patch) => onChange({ ...filters, ...patch })
  return (
    <div className="card p-3 space-y-2">
      <div className="grid gap-2 sm:grid-cols-4">
        <input className="input sm:col-span-2" placeholder="Search name, memories, markings…" value={filters.q} onChange={(e) => set({ q: e.target.value })} />
        <select className="select" value={filters.color} onChange={(e) => set({ color: e.target.value })}>
          <option value="">All colors</option>
          {FIESTA_COLORS.map((c) => <option key={c.name}>{c.name}</option>)}
        </select>
        <select className="select" value={filters.dishType} onChange={(e) => set({ dishType: e.target.value })}>
          <option value="">All dish types</option>
          {DISH_TYPES.map((d) => <option key={d}>{d}</option>)}
        </select>
      </div>
      <div className="grid gap-2 sm:grid-cols-4">
        <select className="select" value={filters.era} onChange={(e) => set({ era: e.target.value })}>
          <option value="">All eras</option>
          <option value="vintage">Vintage</option>
          <option value="post_1986">Post-1986</option>
        </select>
        <select className="select" value={filters.valued} onChange={(e) => set({ valued: e.target.value })}>
          <option value="">Any value status</option>
          <option value="with">Has value</option>
          <option value="without">Missing value</option>
        </select>
        <select className="select" value={filters.flag} onChange={(e) => set({ flag: e.target.value })}>
          <option value="">All pieces</option>
          <option value="sell">Flagged to sell</option>
          <option value="retired">Retired only</option>
          <option value="limited">Limited edition only</option>
        </select>
        <select className="select" value={filters.sort} onChange={(e) => set({ sort: e.target.value })}>
          <option value="recent">Newest first</option>
          <option value="name">Name A–Z</option>
          <option value="value_desc">Value high → low</option>
          <option value="value_asc">Value low → high</option>
          <option value="qty_desc">Quantity high → low</option>
        </select>
      </div>
      {totals && (
        <div className="text-xs text-slate-500">
          Showing {totals.shown} of {totals.total} · Total assessed value: ${totals.value.toFixed(2)}
        </div>
      )}
    </div>
  )
}
