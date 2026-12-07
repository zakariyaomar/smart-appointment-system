import { Star } from 'lucide-react'
import { busiestDays, monthlyRevenue, serviceMix, topSpecialists } from '../../data/mock'
import { PageHeader, SampleNote, StatTile } from '../../components/AdminUi'

function Bars({ data, format = (v) => v }) {
  const max = Math.max(...data.map((d) => d.value))
  return (
    <div className="flex h-48 items-end gap-3">
      {data.map((d) => (
        <div key={d.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
          <span className="text-xs text-gray-500">{format(d.value)}</span>
          <span className="w-full rounded-t-lg bg-lime-brand" style={{ height: `${(d.value / max) * 75}%` }} />
          <span className="text-xs text-gray-500">{d.label}</span>
        </div>
      ))}
    </div>
  )
}

export default function AdminAnalytics() {
  const revenue = monthlyRevenue.reduce((n, m) => n + m.value, 0)
  const mixTotal = serviceMix.reduce((n, s) => n + s.value, 0)

  return (
    <div className="space-y-4">
      <PageHeader title="Analytics" subtitle="How the business is performing." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile label="Revenue (6 months)" value={`$${revenue.toLocaleString()}`} hint="+12% vs previous period" />
        <StatTile label="Appointments" value="650" hint="+8% vs previous period" />
        <StatTile label="Completion rate" value="91%" />
        <StatTile label="Cancellations" value="6%" hint="Down from 9%" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-3xl bg-white p-6">
          <h2 className="font-semibold">Monthly revenue</h2>
          <div className="mt-4">
            <Bars data={monthlyRevenue} format={(v) => `$${(v / 1000).toFixed(1)}k`} />
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6">
          <h2 className="font-semibold">Busiest days</h2>
          <div className="mt-4">
            <Bars data={busiestDays} />
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6">
          <h2 className="font-semibold">Service popularity</h2>
          <ul className="mt-4 space-y-4">
            {serviceMix.map((s) => (
              <li key={s.label}>
                <div className="flex justify-between text-sm">
                  <span>{s.label}</span>
                  <span className="text-gray-500">{Math.round((s.value / mixTotal) * 100)}%</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-gray-100">
                  <div className="h-2 rounded-full" style={{ width: `${(s.value / mixTotal) * 100}%`, background: s.color }} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl bg-white p-6">
          <h2 className="font-semibold">Top specialists</h2>
          <ul className="mt-4 divide-y">
            {topSpecialists.map((s, i) => (
              <li key={s.name} className="flex items-center gap-3 py-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-lime-soft text-sm font-semibold">{i + 1}</span>
                <div className="flex-1">
                  <p className="font-semibold">{s.name}</p>
                  <p className="text-xs text-gray-500">{s.bookings} bookings</p>
                </div>
                <span className="flex items-center gap-1 text-sm">
                  <Star size={14} className="fill-amber-400 text-amber-400" /> {s.rating}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <SampleNote />
    </div>
  )
}
