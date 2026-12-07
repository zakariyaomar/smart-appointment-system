import { useState } from 'react'
import { useAuth } from '../../lib/auth'
import { useApi } from '../../lib/api'
import { PageHeader, SearchBox, StatTile, Status, td, th } from '../../components/AdminUi'

export default function AdminCustomers() {
  const { token } = useAuth()
  const { data, error, loading } = useApi('/api/admin/customers', token)
  const [query, setQuery] = useState('')

  const all = data?.customers ?? []
  const q = query.trim().toLowerCase()
  const list = all.filter((c) => `${c.name} ${c.email} ${c.phone ?? ''}`.toLowerCase().includes(q))
  const [now] = useState(() => Date.now())
  const monthAgo = now - 30 * 24 * 60 * 60 * 1000

  return (
    <div className="space-y-4">
      <PageHeader title="Customers" subtitle="Everyone who has created an account." action={<SearchBox value={query} onChange={setQuery} placeholder="Search customers" />} />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Total customers" value={all.length} />
        <StatTile label="New in last 30 days" value={all.filter((c) => new Date(c.createdAt) > monthAgo).length} />
        <StatTile label="With bookings" value={all.filter((c) => c.appointmentCount > 0).length} />
      </div>

      <Status loading={loading} error={error} empty={!loading && !error && list.length === 0 && 'No customers found.'}>
        <div className="overflow-x-auto rounded-3xl bg-white">
          <table className="w-full min-w-[600px]">
            <thead className="border-b">
              <tr>
                <th className={th}>Customer</th>
                <th className={th}>Phone</th>
                <th className={th}>Joined</th>
                <th className={th}>Bookings</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {list.map((c) => (
                <tr key={c.id}>
                  <td className={td}>
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-lime-soft font-semibold">{c.name[0]?.toUpperCase()}</span>
                      <div>
                        <p className="font-semibold">{c.name}</p>
                        <p className="text-xs text-gray-500">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className={td}>{c.phone ?? '-'}</td>
                  <td className={td}>{new Date(c.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                  <td className={td}>{c.appointmentCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Status>
    </div>
  )
}
