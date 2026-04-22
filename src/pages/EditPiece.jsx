import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import PieceForm from '../components/PieceForm.jsx'
import { getPiece, updatePiece } from '../lib/db'

export default function EditPiece () {
  const { id } = useParams()
  const nav = useNavigate()
  const [piece, setPiece] = useState(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(null)

  useEffect(() => {
    getPiece(id).then(setPiece).catch((e) => setErr(e.message))
  }, [id])

  async function submit (row) {
    setBusy(true); setErr(null)
    try {
      await updatePiece(id, row)
      nav(`/piece/${id}`, { replace: true })
    } catch (e) { setErr(e.message); setBusy(false) }
  }

  if (err) return <p className="text-sm text-red-600">{err}</p>
  if (!piece) return <p className="text-sm text-slate-500">Loading…</p>

  return (
    <div className="space-y-3">
      <h1 className="text-xl font-semibold">Edit piece</h1>
      <PieceForm initial={piece} onSubmit={submit} submitting={busy} onCancel={() => nav(-1)} />
    </div>
  )
}
