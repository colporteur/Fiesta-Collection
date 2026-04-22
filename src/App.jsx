import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { supabase, supabaseConfigured } from './lib/supabase'
import Login from './components/Login.jsx'
import Nav from './components/Nav.jsx'
import Collection from './pages/Collection.jsx'
import AddPiece from './pages/AddPiece.jsx'
import EditPiece from './pages/EditPiece.jsx'
import PieceDetail from './pages/PieceDetail.jsx'
import Settings from './pages/Settings.jsx'

export default function App () {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let unsub
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data } = supabase.auth.onAuthStateChange((_evt, s) => setSession(s))
    unsub = data.subscription
    return () => unsub?.unsubscribe()
  }, [])

  if (!supabaseConfigured) {
    return (
      <div className="mx-auto max-w-lg p-8">
        <h1 className="text-xl font-semibold mb-2">Setup needed</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          This app isn't configured yet. Create a <code>.env</code> file with
          <code> VITE_SUPABASE_URL</code> and <code> VITE_SUPABASE_ANON_KEY</code>,
          or set them as GitHub Actions secrets before building. See
          <strong> SETUP.md</strong> in the repo.
        </p>
      </div>
    )
  }

  if (loading) {
    return <div className="p-8 text-sm text-slate-500">Loading…</div>
  }

  if (!session) {
    return <Login />
  }

  return (
    <div className="min-h-full flex flex-col">
      <Nav email={session.user?.email} />
      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-4 pb-24">
        <Routes>
          <Route path="/" element={<Collection />} />
          <Route path="/add" element={<AddPiece />} />
          <Route path="/piece/:id" element={<PieceDetail />} />
          <Route path="/piece/:id/edit" element={<EditPiece />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
