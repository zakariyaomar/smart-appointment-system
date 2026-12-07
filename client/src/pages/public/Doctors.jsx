import { useState } from 'react'
import { Search } from 'lucide-react'
import DoctorCard from '../../components/public/DoctorCard'
import { useApi } from '../../lib/api'

export default function Doctors() {
  const [query, setQuery] = useState('')
  const { data, error, loading } = useApi('/api/doctors')
  const q = query.trim().toLowerCase()
  const list = (data?.doctors ?? []).filter((d) => `${d.name} ${d.title ?? ''}`.toLowerCase().includes(q))

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">Our Doctors</h1>
      <p className="mt-2 text-slate-500">Find the right specialist and book a consultation.</p>

      <label className="relative mt-6 block max-w-md">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or specialty"
          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
        />
      </label>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((d) => (
          <DoctorCard key={d.id} doctor={d} />
        ))}
      </div>
      {loading && <p className="mt-8 text-slate-500">Loading doctors…</p>}
      {error && <p className="mt-8 text-red-600">Could not load doctors. Please try again later.</p>}
      {!loading && !error && list.length === 0 && <p className="mt-8 text-slate-500">No doctors found.</p>}
    </section>
  )
}
