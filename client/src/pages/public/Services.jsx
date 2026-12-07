import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import { useApi } from '../../lib/api'
import { money } from '../../lib/format'

export default function Services() {
  const { data, error, loading } = useApi('/api/services')
  const services = data?.services ?? []

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">Our Services</h1>
      <p className="mt-2 text-slate-500">Choose a service, then pick a doctor and time.</p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {services.map((s) => (
          <div key={s.id} className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">{s.name}</h2>
            <p className="mt-2 flex-1 text-sm text-slate-500">{s.description}</p>
            <p className="mt-4 flex items-center gap-1 text-sm text-slate-500">
              <Clock size={14} /> {s.durationMinutes} min
            </p>
            <p className="mt-1 text-2xl font-bold text-blue-600">{money(s.priceCents)}</p>
            <p className="text-xs text-slate-500">Deposit {money(s.depositCents)}</p>
            <Link to="/book" className="mt-4 rounded-xl bg-blue-600 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700">
              Book Now
            </Link>
          </div>
        ))}
      </div>
      {loading && <p className="mt-8 text-slate-500">Loading services…</p>}
      {error && <p className="mt-8 text-red-600">Could not load services. Please try again later.</p>}
      {!loading && !error && services.length === 0 && <p className="mt-8 text-slate-500">No services available yet.</p>}
    </section>
  )
}
