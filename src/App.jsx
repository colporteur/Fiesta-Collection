import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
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
    }).catch(console.error).finally(() => setLoading(false))
    const { data } = supabase.auth.onAuthStateChange((_evt, s) => setSession(s))
    unsub = data.subscription
    return () => unsub?.unsubscribe()
  }, [])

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
