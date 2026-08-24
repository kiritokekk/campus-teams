import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import NotificationBell from './NotificationBell'

export default function Navbar() {
  const { profile, logout } = useAuth()
  if (!profile) return null
  return (
    <nav className="sticky top-0 z-20 flex items-center justify-between border-b border-ink/10 bg-paper/95 px-6 py-3 backdrop-blur">
      <Link to="/dashboard" className="font-display text-lg font-semibold tracking-tight text-ink">
        Campus<span className="text-signal">Teams</span>
      </Link>
      <div className="flex items-center gap-4">
        <span className="hidden text-sm text-ink/60 sm:inline">
          {profile.name} · <span className="capitalize">{profile.role}</span>
        </span>
        <NotificationBell />
        <button
          onClick={logout}
          className="rounded-md border border-ink/15 px-3 py-1.5 text-sm font-medium text-ink/80 transition hover:bg-ink/5"
        >
          Log out
        </button>
      </div>
    </nav>
  )
}
