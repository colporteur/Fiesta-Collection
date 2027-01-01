import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Login () {
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(null)

  const address = email.trim().toLowerCase()

  async function sendCode (e) {
    e.preventDefault()
    setBusy(true); setErr(null)
    const { error } = await supabase.auth.signInWithOtp({ email: address })
    setBusy(false)
    if (error) setErr(error.message)
    else setSent(true)
  }

  async function signIn (e) {
    e.preventDefault()
    setBusy(true); setErr(null)
    const { error } = await supabase.auth.verifyOtp({
      email: address, token: code.replace(/\D/g, ''), type: 'email'
    })
    // Start fresh so the whole app picks up the new sign-in.
    if (!error) { window.location.replace('/'); return }
    setBusy(false)
    setErr("That code didn't work. Check the newest email, or send a new code.")
  }

  return (
    <div className="mx-auto max-w-sm p-6 mt-16">
      <h1 className="text-2xl font-semibold mb-1">Fiestaware Tracker</h1>
      <p className="text-sm text-slate-500 mb-6">Sign in to continue.</p>
      {!sent
        ? (
          <form onSubmit={sendCode} className="space-y-3">
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>
            {err && <div className="text-sm text-red-600">{err}</div>}
            <button type="submit" className="btn-primary w-full" disabled={busy}>
              {busy ? 'Sending…' : 'Email me a sign-in code'}
            </button>
          </form>
          )
        : (
          <form onSubmit={signIn} className="space-y-3">
            <p className="text-sm text-slate-500">
              If {address} has an account, a code is on its way from Neon Auth. It can land in the spam folder the first time.
            </p>
            <div>
              <label className="label" htmlFor="code">Sign-in code</label>
              <input
                id="code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                autoFocus
                className="input"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
              />
            </div>
            {err && <div className="text-sm text-red-600">{err}</div>}
            <div className="flex gap-2">
              <button type="submit" className="btn-primary flex-1" disabled={busy}>
                {busy ? 'Signing in…' : 'Sign in'}
              </button>
              <button type="button" className="btn" onClick={() => { setSent(false); setCode(''); setErr(null) }}>
                Send a new code
              </button>
            </div>
          </form>
          )}
    </div>
  )
}
