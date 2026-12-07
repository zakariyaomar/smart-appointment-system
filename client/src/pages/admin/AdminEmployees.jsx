import { useState } from 'react'
import { useAuth } from '../../lib/auth'
import { useApi } from '../../lib/api'
import { PageHeader, SearchBox, StatTile, Status, td, th } from '../../components/AdminUi'

export default function AdminEmployees() {
  const { token } = useAuth()
  const { data, error, loading } = useApi('/api/admin/employees', token)
  const [query, setQuery] = useState('')

  const all = data?.employees ?? []
  const q = query.trim().toLowerCase()
  const list = all.filter((e) => `${e.name} ${e.title ?? ''} ${e.email}`.toLowerCase().includes(q))

  return (
    <div className="space-y-4">
      <PageHeader title="Employees" subtitle="Doctors and specialists who take bookings." action={<SearchBox value={query} onChange={setQuery} placeholder="Search employees" />} />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Total employees" value={all.length} />
        <StatTile label="Active" value={all.filter((e) => e.active).length} />
        <StatTile label="Bookings handled" value={all.reduce((n, e) => n + e.appointmentCount, 0)} />
      </div>

      <Status loading={loading} error={error} empty={!loading && !error && list.length === 0 && 'No employees found.'}>
        <div className="overflow-x-auto rounded-3xl bg-white">
          <table className="w-full min-w-[640px]">
            <thead className="border-b">
              <tr>
                <th className={th}>Name</th>
                <th className={th}>Specialty</th>
                <th className={th}>Services</th>
                <th className={th}>Bookings</th>
                <th className={th}>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {list.map((e) => (
                <tr key={e.id}>
                  <td className={td}>
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-lime-soft font-semibold">{e.name.replace('Dr. ', '')[0]}</span>
                      <div>
                        <p className="font-semibold">{e.name}</p>
                        <p className="text-xs text-gray-500">{e.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className={td}>{e.title ?? '-'}</td>
                  <td className={td}>
                    <div className="flex flex-wrap gap-1">
                      {e.services.map((s) => (
                        <span key={s.id} className="rounded-full bg-lime-soft px-2.5 py-0.5 text-xs">
                          {s.name}
                        </span>
                      ))}
                      {e.services.length === 0 && <span className="text-gray-400">None</span>}
                    </div>
                  </td>
                  <td className={td}>{e.appointmentCount}</td>
                  <td className={td}>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${e.active ? 'bg-lime-soft text-lime-700' : 'bg-gray-100 text-gray-500'}`}>
                      {e.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Status>
    </div>
  )
}
