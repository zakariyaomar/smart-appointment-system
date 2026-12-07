import { useState } from 'react'
import { customerBookings, services } from '../../data/mock'
import { bookingDate, formatDate, money } from '../../lib/format'

const status = {
  CONFIRMED: { label: 'Paid', style: 'bg-emerald-100 text-emerald-700' },
  COMPLETED: { label: 'Paid', style: 'bg-emerald-100 text-emerald-700' },
  PENDING: { label: 'Pending', style: 'bg-amber-100 text-amber-700' },
  CANCELLED: { label: 'Refunded', style: 'bg-slate-100 text-slate-600' },
}

export default function PaymentHistory() {
  const [today] = useState(() => new Date())
  const rows = customerBookings
    .map((b) => ({ ...b, deposit: services.find((s) => s.name === b.service)?.depositCents ?? 0, date: bookingDate(today, b.inDays) }))
    .sort((a, b) => b.date - a.date)

  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold">Payment History</h1>
      <ul className="divide-y rounded-2xl border border-slate-100">
        {rows.map((r) => (
          <li key={r.id} className="flex flex-wrap items-center gap-3 p-4">
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{r.service} deposit</p>
              <p className="text-sm text-slate-500">{formatDate(r.date)}</p>
            </div>
            <span className="font-semibold">{money(r.deposit)}</span>
            <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${status[r.status].style}`}>{status[r.status].label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
