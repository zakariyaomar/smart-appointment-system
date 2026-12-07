import { Navigate, useLocation } from 'react-router-dom'
import BookAppointment from '../customer/BookAppointment'
import { useAuth } from '../../lib/auth'

// Customers must be signed in to book; reuses the existing booking flow.
export default function Book() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <p className="p-10 text-center text-sm text-slate-500">Loading…</p>
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <BookAppointment />
    </div>
  )
}
