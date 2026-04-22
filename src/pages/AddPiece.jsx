import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PieceForm from '../components/PieceForm.jsx'
import { createPiece } from '../lib/db'
import { supabase } from '../lib/supabase'

export default function AddPiece () {
  const nav = useNavigate()
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(null)

  async function submit (row) {
    setBusy(true); setErr(null)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      const created = await createPiece({ ...row, created_by: user?.id || null })
      nav(`/piece/${created.id}`, { replace: true })
    } catch (e) {
      console.error(e); setErr(e.message); setBusy(false)
    }
  }

  return (
    <div className="space-y-3">
      <h1 className="text-xl font-semibold">Add a piece</h1>
      {err && <p className="text-sm text-red-600">{err}</p>}
      <PieceForm onSubmit={submit} submitting={busy} onCancel={() => nav(-1)} />
    </div>
  )
}
