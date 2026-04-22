import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { assessedValue, deletePiece, getPiece } from '../lib/db'
import { deletePhoto, signedUrl } from '../lib/photos'
import ColorSwatch from '../components/ColorSwatch.jsx'
import QuickLinks from '../components/QuickLinks.jsx'

export default function PieceDetail () {
  const { id } = useParams()
  const nav = useNavigate()
  const [piece, setPiece] = useState(null)
  const [photo, setPhoto] = useState(null)
  const [err, setErr] = useState(null)

  useEffect(() => {
    let alive = true
    getPiece(id).then(async (p) => {
      if (!alive) return
      setPiece(p)
      if (p?.photo_path) {
        const u = await signedUrl(p.photo_path, { expires: 60 * 60 })
        if (alive) setPhoto(u)
      }
    }).catch((e) => setErr(e.message))
    return () => { alive = false }
  }, [id])

  async function remove () {
    if (!confirm(`Delete "${piece.name}"? This cannot be undone.`)) return
    try {
      if (piece.photo_path) { deletePhoto(piece.photo_path).catch(() => {}) }
      await deletePiece(id)
      nav('/', { replace: true })
    } catch (e) { setErr(e.message) }
  }

  if (err) return <p className="text-sm text-red-600">{err}</p>
  if (!piece) return <p className="text-sm text-slate-500">Loading…</p>

  const v = assessedValue(piece)
  const sp = [...(piece.sold_prices || [])].sort((a, b) => (b.date || '').localeCompare(a.date || ''))

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-xl font-semibold flex-1">{piece.name}</h1>
        <Link to={`/piece/${id}/edit`} className="btn-primary">Edit</Link>
        <button className="btn-danger" onClick={remove}>Delete</button>
      </div>

      <div className="grid gap-4 sm:grid-cols-[auto_1fr]">
        <div className="w-full sm:w-64 aspect-square overflow-hidden rounded-md border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
          {photo
            ? <img src={photo} alt="" className="w-full h-full object-cover" />
            : <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">No photo</div>}
        </div>

        <div className="card p-3 space-y-2 text-sm">
          <Row label="Color">{piece.color ? <ColorSwatch name={piece.color} showName /> : '—'}</Row>
          <Row label="Dish type">{piece.dish_type || '—'}</Row>
          <Row label="Condition">{piece.condition || '—'}</Row>
          <Row label="Quantity">{piece.quantity ?? 1}</Row>
          <Row label="Era">{piece.era === 'vintage' ? 'Vintage' : piece.era === 'post_1986' ? 'Post-1986' : '—'}</Row>
          <Row label="Season">{piece.season || '—'}</Row>
          <Row label="Flags">
            {[piece.is_retired && 'Retired', piece.is_limited_edition && 'Limited', piece.flag_to_sell && 'Flag to sell']
              .filter(Boolean).join(' · ') || '—'}
          </Row>
          <Row label="Paired colors">
            {(piece.paired_colors || []).length > 0
              ? <span className="flex flex-wrap gap-1.5">
                  {piece.paired_colors.map((c) => <span key={c} className="chip"><ColorSwatch name={c} size={10} />{c}</span>)}
                </span>
              : '—'}
          </Row>
          <Row label="Acquired">
            {[piece.acquisition_date, piece.acquisition_source].filter(Boolean).join(' · ') || '—'}
            {piece.acquisition_price != null && <> · ${Number(piece.acquisition_price).toFixed(2)}</>}
          </Row>
          <Row label="Location">{piece.location || '—'}</Row>
          <Row label="Markings">{piece.markings || '—'}</Row>
          <Row label="Assessed value">
            {v != null ? `$${v.toFixed(2)}` : '—'}
            {piece.assessed_value != null && <span className="text-xs text-slate-500"> (override)</span>}
          </Row>
        </div>
      </div>

      {piece.memories && (
        <section>
          <h2 className="label mb-1">Memories</h2>
          <p className="whitespace-pre-wrap text-sm">{piece.memories}</p>
        </section>
      )}

      <section>
        <h2 className="label mb-1">Quick lookup</h2>
        <QuickLinks query={piece.name} />
      </section>

      <section>
        <h2 className="label mb-1">Sold price history</h2>
        {sp.length === 0
          ? <p className="text-sm text-slate-500">No prices logged yet.</p>
          : <ul className="space-y-1 text-sm">
              {sp.map((e, i) => (
                <li key={i} className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{e.price != null ? `$${Number(e.price).toFixed(2)}` : '—'}</span>
                  <span className="text-slate-500">{e.date || '—'}</span>
                  {e.url && <a href={e.url} target="_blank" rel="noreferrer" className="underline text-xs">source</a>}
                  {e.notes && <span className="text-xs text-slate-500">— {e.notes}</span>}
                </li>
              ))}
            </ul>}
      </section>
    </div>
  )
}

function Row ({ label, children }) {
  return (
    <div className="grid grid-cols-[8rem_1fr] gap-2">
      <div className="text-slate-500">{label}</div>
      <div>{children}</div>
    </div>
  )
}
