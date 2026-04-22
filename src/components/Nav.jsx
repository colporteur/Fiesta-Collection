import { Link, NavLink } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Nav ({ email }) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2">
        <Link to="/" className="font-semibold">Fiestaware</Link>
        <nav className="flex-1 flex items-center gap-1 text-sm">
          <NavLink to="/" end className={({ isActive }) => `px-2 py-1 rounded ${isActive ? 'bg-slate-100 dark:bg-slate-800' : ''}`}>
            Collection
          </NavLink>
          <NavLink to="/add" className={({ isActive }) => `px-2 py-1 rounded ${isActive ? 'bg-slate-100 dark:bg-slate-800' : ''}`}>
            Add
          </NavLink>
          <NavLink to="/settings" className={({ isActive }) => `px-2 py-1 rounded ${isActive ? 'bg-slate-100 dark:bg-slate-800' : ''}`}>
            Settings
          </NavLink>
        </nav>
        <span className="hidden sm:inline text-xs text-slate-500">{email}</span>
        <button className="btn" onClick={() => supabase.auth.signOut()}>Sign out</button>
      </div>
    </header>
  )
}
