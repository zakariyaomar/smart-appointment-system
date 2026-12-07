import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../lib/auth'

// Admins can open every area; other roles only their own.
export default function RequireRole({ roles, children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <div className="grid min-h-screen place-items-center text-sm text-slate-500">Loading…</div>
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />
  if (user.role !== 'ADMIN' && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}
