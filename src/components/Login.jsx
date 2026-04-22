import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Login () {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(null)
  const [info, setInfo] = useState(null)

  async function signIn (e) {
    e.preventDefault()
    setBusy(true); setErr(null); setInfo(null)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setBusy(false)
    if (error) setErr(error.message)
  }

  async function sendMagicLink () {
    setBusy(true); setErr(null); setInfo(null)
    const { error } = await supabase.auth.signInWithOtp({ email })
    setBusy(false)
    if (error) setErr(error.message)
    else setInfo('Check your email for a sign-in link.')
  }

  return (
    <div className="mx-auto max-w-sm p-6 mt-16">
      <h1 className="text-2xl font-semibold mb-1">Fiestaware Tracker</h1>
      <p className="text-sm text-slate-500 mb-6">Sign in to continue.</p>
      <form onSubmit={signIn} className="space-y-3">
        <div>
          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </div>
        <div>
          <label className="label">Password</label>
          <input
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </div>
        {err && <div className="text-sm text-red-600">{err}</div>}
        {info && <div className="text-sm text-green-600">{info}</div>}
        <div className="flex gap-2">
          <button type="submit" className="btn-primary flex-1" disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
          <button type="button" className="btn" onClick={sendMagicLink} disabled={busy || !email}>
            Email me a link
          </button>
        </div>
      </form>
      <p className="mt-4 text-xs text-slate-500">
        Accounts are created by the project owner in the Supabase dashboard.
        Forgot password? Use the magic-link option above.
      </p>
    </div>
  )
}
