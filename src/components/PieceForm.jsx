import { useEffect, useState } from 'react'
import ColorSelect from './ColorSelect.jsx'
import MultiColorSelect from './MultiColorSelect.jsx'
import PhotoUploader from './PhotoUploader.jsx'
import SoldPricesEditor from './SoldPricesEditor.jsx'
import QuickLinks from './QuickLinks.jsx'
import { DISH_TYPES } from '../lib/dishTypes'
import { CONDITIONS } from '../lib/conditions'
import { DEFAULT_SEASONS, loadAllSeasons, addCustomSeason } from '../lib/seasons'

const EMPTY = {
  name: '',
  dish_type: '',
  color: null,
  condition: '',
  quantity: 1,
  era: '',
  is_retired: false,
  is_limited_edition: false,
  season: '',
  paired_colors: [],
  memories: '',
  flag_to_sell: false,
  photo_path: null,
  acquisition_date: '',
  acquisition_price: '',
  acquisition_source: '',
  location: '',
  markings: '',
  assessed_value: '',
  sold_prices: []
}

export default function PieceForm ({ initial, onSubmit, submitting, onCancel }) {
  const [form, setForm] = useState({ ...EMPTY, ...(initial || {}) })
  const [seasons, setSeasons] = useState(DEFAULT_SEASONS)
  const [newSeason, setNewSeason] = useState('')

  useEffect(() => { loadAllSeasons().then(setSeasons) }, [])

  function set (patch) { setForm((f) => ({ ...f, ...patch })) }

  async function addSeason () {
    const clean = newSeason.trim()
    if (!clean) return
    await addCustomSeason(clean)
    const next = await loadAllSeasons()
    setSeasons(next)
    set({ season: clean })
    setNewSeason('')
  }

  function submit (e) {
    e.preventDefault()
    const payload = {
      ...form,
      quantity: Number(form.quantity) || 1,
      acquisition_price: form.acquisition_price === '' ? null : Number(form.acquisition_price),
      assessed_value: form.assessed_value === '' ? null : Number(form.assessed_value),
      // nullify empties that the DB expects as null
      dish_type: form.dish_type || null,
      color: form.color || null,
      condition: form.condition || null,
      era: form.era || null,
      season: form.season || null,
      memories: form.memories || null,
      acquisition_date: form.acquisition_date || null,
      acquisition_source: form.acquisition_source || null,
      location: form.location || null,
      markings: form.markings || null
    }
    onSubmit(payload)
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-[auto_1fr]">
        <PhotoUploader value={form.photo_path} onChange={(p) => set({ photo_path: p })} />
        <div className="space-y-3 min-w-0">
          <div>
            <label className="label">Name / description *</label>
            <input
              required
              className="input"
              value={form.name}
              onChange={(e) => set({ name: e.target.value })}
              placeholder="e.g. Vintage Cobalt 10½&quot; Dinner Plate"
            />
          </div>
          <QuickLinks query={form.name} />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label">Dish type</label>
          <select className="select" value={form.dish_type || ''} onChange={(e) => set({ dish_type: e.target.value })}>
            <option value="">—</option>
            {DISH_TYPES.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Color</label>
          <ColorSelect value={form.color} onChange={(v) => set({ color: v })} />
        </div>
        <div>
          <label className="label">Condition</label>
          <select className="select" value={form.condition || ''} onChange={(e) => set({ condition: e.target.value })}>
            <option value="">—</option>
            {CONDITIONS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Quantity</label>
          <input type="number" min="0" className="input" value={form.quantity} onChange={(e) => set({ quantity: e.target.value })} />
        </div>
        <div>
          <label className="label">Era</label>
          <select className="select" value={form.era || ''} onChange={(e) => set({ era: e.target.value })}>
            <option value="">—</option>
            <option value="vintage">Vintage (pre-1986)</option>
            <option value="post_1986">Post-1986</option>
          </select>
        </div>
        <div>
          <label className="label">Season / holiday</label>
          <div className="flex gap-2">
            <select className="select" value={form.season || ''} onChange={(e) => set({ season: e.target.value })}>
              <option value="">—</option>
              {seasons.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="mt-1 flex gap-2">
            <input className="input" placeholder="Add new season…" value={newSeason} onChange={(e) => setNewSeason(e.target.value)} />
            <button type="button" className="btn" onClick={addSeason} disabled={!newSeason.trim()}>Add</button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.is_retired} onChange={(e) => set({ is_retired: e.target.checked })} />
          Retired color / piece
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.is_limited_edition} onChange={(e) => set({ is_limited_edition: e.target.checked })} />
          Limited edition
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.flag_to_sell} onChange={(e) => set({ flag_to_sell: e.target.checked })} />
          Flag to sell
        </label>
      </section>

      <section>
        <label className="label">Paired color schemes</label>
        <MultiColorSelect values={form.paired_colors || []} onChange={(v) => set({ paired_colors: v })} />
      </section>

      <section>
        <label className="label">Personal memories</label>
        <textarea
          rows={3}
          className="textarea"
          value={form.memories || ''}
          onChange={(e) => set({ memories: e.target.value })}
          placeholder="Where/when you got it, who it reminds you of, any story behind it."
        />
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label">Acquired on</label>
          <input type="date" className="input" value={form.acquisition_date || ''} onChange={(e) => set({ acquisition_date: e.target.value })} />
        </div>
        <div>
          <label className="label">Acquired price</label>
          <input type="number" step="0.01" className="input" value={form.acquisition_price} onChange={(e) => set({ acquisition_price: e.target.value })} />
        </div>
        <div>
          <label className="label">Acquired from</label>
          <input type="text" className="input" value={form.acquisition_source || ''} onChange={(e) => set({ acquisition_source: e.target.value })} placeholder="Shop, estate sale, gift…" />
        </div>
        <div>
          <label className="label">Storage location</label>
          <input type="text" className="input" value={form.location || ''} onChange={(e) => set({ location: e.target.value })} placeholder="China cabinet, top shelf…" />
        </div>
        <div className="sm:col-span-2">
          <label className="label">Markings / backstamp</label>
          <input type="text" className="input" value={form.markings || ''} onChange={(e) => set({ markings: e.target.value })} />
        </div>
      </section>

      <section>
        <label className="label">Known sold prices over time</label>
        <SoldPricesEditor value={form.sold_prices || []} onChange={(v) => set({ sold_prices: v })} />
      </section>

      <section>
        <label className="label">Assessed value (override)</label>
        <input
          type="number" step="0.01" className="input max-w-xs"
          value={form.assessed_value}
          onChange={(e) => set({ assessed_value: e.target.value })}
          placeholder="Leave blank to use most recent sold price"
        />
      </section>

      <div className="flex gap-2 pt-2">
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'Saving…' : 'Save'}
        </button>
        {onCancel && <button type="button" className="btn" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
