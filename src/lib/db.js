import { supabase } from './supabase'

export async function listPieces () {
  const { data, error } = await supabase
    .from('pieces')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function getPiece (id) {
  const { data, error } = await supabase.from('pieces').select('*').eq('id', id).single()
  if (error) throw error
  return data
}

export async function createPiece (row) {
  const { data, error } = await supabase.from('pieces').insert(row).select().single()
  if (error) throw error
  return data
}

export async function updatePiece (id, row) {
  const { data, error } = await supabase.from('pieces').update(row).eq('id', id).select().single()
  if (error) throw error
  return data
}

export async function deletePiece (id) {
  const { error } = await supabase.from('pieces').delete().eq('id', id)
  if (error) throw error
}

// Compute the displayed "current value" for a piece: override if set,
// else most recent sold price, else null.
export function assessedValue (piece) {
  if (piece?.assessed_value != null && piece.assessed_value !== '') {
    return Number(piece.assessed_value)
  }
  const sp = piece?.sold_prices || []
  if (!sp.length) return null
  const sorted = [...sp].sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  const n = Number(sorted[0]?.price)
  return Number.isFinite(n) ? n : null
}
