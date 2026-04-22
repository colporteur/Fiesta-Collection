import { createClient } from '@supabase/supabase-js'

// These are read from env vars at build time. See .env.example.
// Vite only exposes vars that start with VITE_.
const url = import.meta.env.VITE_SUPABASE_URL
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !anon) {
  // Don't throw — we want the UI to render a helpful message.
  console.warn(
    '[fiesta] Missing VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY. ' +
      'Copy .env.example to .env and fill in your Supabase project credentials.'
  )
}

export const supabase = createClient(url || 'http://invalid', anon || 'invalid', {
  auth: { persistSession: true, autoRefreshToken: true }
})

export const supabaseConfigured = Boolean(url && anon)
