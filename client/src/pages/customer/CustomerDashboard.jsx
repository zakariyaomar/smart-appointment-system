import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Bot, CalendarPlus, CircleCheck, Scissors, Smile, Stethoscope } from 'lucide-react'
import { customerBookings } from '../../data/mock'
import { bookingDate, formatDate } from '../../lib/format'
import { useApi } from '../../lib/api'
import DoctorCard from '../../components/public/DoctorCard'

const icons = { 'General Consultation': Stethoscope, 'Dental Cleaning': Smile, 'Haircut & Styling': Scissors }

const badge = {
  CONFIRMED: 'bg-emerald-100 text-emerald-700',
  PENDING: 'bg-amber-100 text-amber-700',
  CANCELLED: 'bg-red-100 text-red-600',
}

export default function CustomerDashboard() {
  const navigate = useNavigate()
  const [today] = useState(() => new Date())
  const [bookings, setBookings] = useState(customerBookings)
  const { data: doctorData, error: doctorError, loading: doctorsLoading } = useApi('/api/doctors')
  const doctors = doctorData?.doctors ?? []

  const upcoming = bookings.filter((b) => b.inDays >= 0).sort((a, b) => a.inDays - b.inDays)
  const confirmed = upcoming.find((b) => b.status === 'CONFIRMED')

  const cancel = (b) => {
    if (window.confirm(`Cancel ${b.service} with ${b.with}?`)) {
      setBookings((list) => list.map((x) => (x.id === b.id ? { ...x, status: 'CANCELLED' } : x)))
    }
  }

  return (
    <div className="space-y-5">
      <Link
        to="/customer/assistant"
        className="flex items-center justify-between rounded-full bg-blue-700 py-2 pl-5 pr-2 text-sm font-medium text-white hover:bg-blue-800"
      >
        <span className="flex items-center gap-3">
          <Bot size={20} /> Discover Our Healthcare Chat Assistant
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-blue-700">
          <ArrowRight size={16} />
        </span>
      </Link>

      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">My Appointments</h1>
        <Link to="/customer/bookings" className="flex items-center gap-1 text-sm font-semibold text-blue-600">
          View All <ArrowRight size={16} />
        </Link>
      </div>

      <ul className="space-y-4">
        {upcoming.map((b) => {
          const Icon = icons[b.service] ?? Stethoscope
          const active = b.status !== 'CANCELLED'
          return (
            <li key={b.id} className="rounded-2xl border border-slate-100 p-5 shadow-sm">
              <div className="flex items-center gap-4">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-600">
                  <Icon size={30} />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold">{b.service}</p>
                  <p className="text-sm text-slate-500">
                    {formatDate(bookingDate(today, b.inDays))} • {b.time}
                  </p>
                  <p className="text-sm text-slate-500">with {b.with}</p>
                  <span className={`mt-2 inline-block rounded-full px-3 py-0.5 text-xs font-semibold ${badge[b.status]}`}>
                    {b.status.charAt(0) + b.status.slice(1).toLowerCase()}
                  </span>
                </div>
              </div>
              {active && (
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <button
                    onClick={() => navigate('/customer/book')}
                    className="rounded-xl border border-blue-200 bg-blue-50 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                  >
                    Reschedule
                  </button>
                  <button
                    onClick={() => cancel(b)}
                    className="rounded-xl border border-red-200 bg-red-50 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </li>
          )
        })}
        {upcoming.length === 0 && (
          <li className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
            You have no upcoming appointments.
          </li>
        )}
      </ul>

      {confirmed && (
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <CircleCheck className="mt-0.5 shrink-0 text-emerald-600" size={22} />
          <div>
            <p className="font-semibold text-emerald-800">Your appointment is confirmed!</p>
            <p className="text-sm text-emerald-700">You will receive a reminder before the appointment.</p>
          </div>
        </div>
      )}

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Our Doctors</h2>
          <Link to="/doctors" className="flex items-center gap-1 text-sm font-semibold text-blue-600">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {doctors.slice(0, 6).map((d) => (
            <DoctorCard key={d.id} doctor={d} bookPath="/customer/book" />
          ))}
        </div>
        {doctorsLoading && <p className="text-sm text-slate-500">Loading doctors…</p>}
        {doctorError && <p className="text-sm text-red-600">Could not load doctors.</p>}
      </section>

      <Link
        to="/customer/book"
        className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
      >
        <CalendarPlus size={18} /> Book new appointment
      </Link>
    </div>
  )
}
