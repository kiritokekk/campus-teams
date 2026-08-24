import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children, role }) {
  const { user, profile, loading } = useAuth()

  if (loading) {
    return <div className="flex h-screen items-center justify-center text-ink/50">Loading…</div>
  }
  if (!user || !profile) return <Navigate to="/login" replace />
  if (role && profile.role !== role) return <Navigate to="/dashboard" replace />
  return children
}
