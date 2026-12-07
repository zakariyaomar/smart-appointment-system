import { useState } from 'react'
import { adminPayments } from '../../data/mock'
import { bookingDate, formatDate, money } from '../../lib/format'
import { PageHeader, SampleNote, StatTile, td, th } from '../../components/AdminUi'

const styles = {
  PAID: 'bg-lime-soft text-lime-700',
  PENDING: 'bg-amber-100 text-amber-700',
  REFUNDED: 'bg-sky-100 text-sky-700',
  FAILED: 'bg-red-100 text-red-600',
}

const filters = ['ALL', 'PAID', 'PENDING', 'REFUNDED', 'FAILED']

export default function AdminPayments() {
  const [today] = useState(() => new Date())
  const [filter, setFilter] = useState('ALL')

  const rows = adminPayments.filter((p) => filter === 'ALL' || p.status === filter)
  const sum = (status) => adminPayments.filter((p) => p.status === status).reduce((n, p) => n + p.amountCents, 0)

  return (
    <div className="space-y-4">
      <PageHeader title="Payments" subtitle="Deposits and payments from customers." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile label="Collected" value={money(sum('PAID'))} />
        <StatTile label="Pending" value={money(sum('PENDING'))} hint="Awaiting confirmation" />
        <StatTile label="Refunded" value={money(sum('REFUNDED'))} />
        <StatTile label="Failed" value={money(sum('FAILED'))} />
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-5 py-2 text-sm capitalize ${filter === f ? 'bg-lime-brand font-semibold text-forest-900' : 'bg-white'}`}
          >
            {f.toLowerCase()}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-3xl bg-white">
        <table className="w-full min-w-[640px]">
          <thead className="border-b">
            <tr>
              <th className={th}>Customer</th>
              <th className={th}>Service</th>
              <th className={th}>Date</th>
              <th className={th}>Method</th>
              <th className={th}>Amount</th>
              <th className={th}>Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((p) => (
              <tr key={p.id}>
                <td className={`${td} font-semibold`}>{p.customer}</td>
                <td className={td}>{p.service}</td>
                <td className={td}>{formatDate(bookingDate(today, p.inDays))}</td>
                <td className={td}>{p.method}</td>
                <td className={td}>{money(p.amountCents)}</td>
                <td className={td}>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[p.status]}`}>{p.status.charAt(0) + p.status.slice(1).toLowerCase()}</span>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-sm text-gray-500">
                  No payments with this status.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <SampleNote />
    </div>
  )
}
