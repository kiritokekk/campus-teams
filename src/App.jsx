import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import RoleSelect from './pages/RoleSelect'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import BrowseProjects from './pages/BrowseProjects'
import ProjectDetails from './pages/ProjectDetails'
import MyRequests from './pages/MyRequests'
import ProjectManagement from './pages/ProjectManagement'
import ManageRequests from './pages/ManageRequests'
import MyTeam from './pages/MyTeam'

export default function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="flex h-screen items-center justify-center text-ink/50">Loading…</div>
  }

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard" /> : <RoleSelect />} />
      <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

      <Route path="/projects" element={<ProtectedRoute role="student"><BrowseProjects /></ProtectedRoute>} />
      <Route path="/projects/:id" element={<ProtectedRoute><ProjectDetails /></ProtectedRoute>} />
      <Route path="/requests" element={<ProtectedRoute role="student"><MyRequests /></ProtectedRoute>} />

      <Route path="/manage-projects" element={<ProtectedRoute role="leader"><ProjectManagement /></ProtectedRoute>} />
      <Route path="/manage-requests" element={<ProtectedRoute role="leader"><ManageRequests /></ProtectedRoute>} />
      <Route path="/my-team" element={<ProtectedRoute role="leader"><MyTeam /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}
