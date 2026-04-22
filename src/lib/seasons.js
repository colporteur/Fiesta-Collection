// Built-in holidays. The app also loads user-added seasons from
// the `custom_seasons` table and merges them with this list.
export const DEFAULT_SEASONS = ['Halloween', 'Christmas', 'Easter']

import { supabase } from './supabase'

export async function loadAllSeasons () {
  const { data, error } = await supabase
    .from('custom_seasons')
    .select('name')
    .order('name', { ascending: true })
  if (error) {
    console.error(error)
    return [...DEFAULT_SEASONS]
  }
  const custom = (data || []).map((r) => r.name)
  // de-dup, preserve built-ins first
  const seen = new Set()
  const merged = []
  for (const n of [...DEFAULT_SEASONS, ...custom]) {
    const key = n.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    merged.push(n)
  }
  return merged
}

export async function addCustomSeason (name) {
  const clean = String(name || '').trim()
  if (!clean) return { error: new Error('empty name') }
  return await supabase.from('custom_seasons').insert({ name: clean })
}
