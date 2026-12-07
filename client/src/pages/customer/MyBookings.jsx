import { useState } from 'react'
import { customerBookings } from '../../data/mock'
import { bookingDate, formatDate } from '../../lib/format'
import StatusBadge from '../../components/StatusBadge'

export default function MyBookings() {
  const [today] = useState(() => new Date())
  const [tab, setTab] = useState('upcoming')
  const [bookings, setBookings] = useState(customerBookings)

  const visible = bookings
    .filter((b) => (tab === 'upcoming' ? b.inDays >= 0 : b.inDays < 0))
    .sort((a, b) => (tab === 'upcoming' ? a.inDays - b.inDays : b.inDays - a.inDays))

  const cancel = (id) => setBookings((list) => list.map((b) => (b.id === id ? { ...b, status: 'CANCELLED' } : b)))

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold text-forest-800">My Bookings</h1>
      <div className="flex gap-2">
        {['upcoming', 'past'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-5 py-2 text-sm capitalize ${tab === t ? 'bg-lime-brand font-semibold text-forest-900' : 'bg-white'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <section className="rounded-3xl bg-white p-2">
        <ul className="divide-y">
          {visible.map((b) => (
            <li key={b.id} className="flex flex-wrap items-center gap-4 p-4">
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{b.service}</p>
                <p className="text-sm text-gray-500">
                  {b.with} · {formatDate(bookingDate(today, b.inDays))} at {b.time}
                </p>
              </div>
              <StatusBadge status={b.status} />
              {tab === 'upcoming' && b.status !== 'CANCELLED' && (
                <button onClick={() => cancel(b.id)} className="rounded-full border border-red-200 px-4 py-1.5 text-sm text-red-600">
                  Cancel
                </button>
              )}
            </li>
          ))}
          {visible.length === 0 && <li className="p-6 text-sm text-gray-500">Nothing to show here.</li>}
        </ul>
      </section>
    </div>
  )
}
