import { User, CalendarDays, Wallet, Scissors, Zap, Pencil, Trash2 } from 'lucide-react'
import { stats, serviceMix, insights, operations } from '../../data/mock'

const icons = { user: User, calendar: CalendarDays, wallet: Wallet, scissors: Scissors }

function StatCard({ label, value, icon, color, bars }) {
  const Icon = icons[icon]
  const max = Math.max(...bars)
  return (
    <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
      <div className="flex items-center gap-2 text-white/90">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/15">
          <Icon size={16} />
        </span>
        {label}
      </div>
      <div className="mt-4 flex items-end justify-between">
        <span className="text-3xl font-semibold text-white">{value}</span>
        <div className="flex h-12 items-end gap-1">
          {bars.map((b, i) => (
            <span
              key={i}
              className="w-2 rounded-sm"
              style={{ height: `${(b / max) * 100}%`, background: color, opacity: 0.5 + (i / bars.length) * 0.5 }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function Donut({ data }) {
  const total = data.reduce((s, d) => s + d.value, 0)
  const r = 54
  const c = 2 * Math.PI * r
  const arcs = data.map((d, i) => {
    const len = (d.value / total) * c
    const offset = data.slice(0, i).reduce((s, x) => s + (x.value / total) * c, 0)
    return { ...d, len, offset }
  })
  return (
    <svg viewBox="0 0 140 140" className="h-36 w-36 -rotate-90">
      {arcs.map((a) => (
        <circle
          key={a.label}
          cx="70"
          cy="70"
          r={r}
          fill="none"
          stroke={a.color}
          strokeWidth="16"
          strokeDasharray={`${a.len - 3} ${c - a.len + 3}`}
          strokeDashoffset={-a.offset}
          strokeLinecap="round"
        />
      ))}
    </svg>
  )
}

const week = [
  { d: 'Mon', n: 23 },
  { d: 'Tue', n: 24 },
  { d: 'Wed', n: 25 },
  { d: 'Thu', n: 26 },
  { d: 'Fri', n: 27 },
  { d: 'Sat', n: 28 },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-4">
      <section className="rounded-3xl bg-gradient-to-br from-black via-forest-900 to-[#2d4a12] p-6 text-white">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-1 text-sm text-white/60">A modern dashboard for efficient appointment and business management.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-3">
        <section className="rounded-3xl bg-white p-6">
          <h2 className="text-lg font-semibold">Service Mix</h2>
          <div className="mt-4 flex items-center gap-6">
            <div className="relative">
              <Donut data={serviceMix} />
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <p className="text-2xl font-semibold">75</p>
                  <p className="text-[11px] text-gray-400">Total Bookings</p>
                </div>
              </div>
            </div>
            <ul className="space-y-3 text-sm">
              {serviceMix.map((d) => (
                <li key={d.label} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} />
                  <span className="text-gray-500">{d.label}</span>
                  <span className="font-semibold">{d.value}%</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-lg font-semibold">Appointments</h2>
            <span className="text-xs text-gray-400">This week</span>
          </div>
          <div className="mt-4 grid grid-cols-[3rem_repeat(6,1fr)] gap-y-3 text-xs text-gray-400">
            <span />
            {week.map((w) => (
              <span key={w.d} className="text-center">
                <span className="block font-semibold text-gray-700">{w.d}</span>
                {w.n}
              </span>
            ))}
            <span>09:00 AM</span>
            <span className="col-span-6 flex h-9 items-center">
              <span className="ml-[16%] w-[52%] rounded-full bg-lime-brand px-3 py-2 text-[11px] font-medium text-forest-900">
                Dental Cleaning
              </span>
            </span>
            <span>10:00 AM</span>
            <span className="col-span-6 flex h-9 items-center">
              <span className="ml-[34%] w-[62%] rounded-full bg-lime-soft px-3 py-2 text-[11px] font-medium text-forest-900">
                Consultation
              </span>
            </span>
            <span>11:00 AM</span>
            <span className="col-span-6 flex h-9 items-center">
              <span className="ml-[0%] w-[40%] rounded-full bg-lime-brand px-3 py-2 text-[11px] font-medium text-forest-900">
               doctor of sexology
              </span>
            </span>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6">
          <h2 className="text-lg font-semibold">AI Smart Insights</h2>
          <ul className="mt-3 divide-y">
            {insights.map((text) => (
              <li key={text} className="flex gap-3 py-3 text-sm text-gray-600">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gray-100">
                  <Zap size={16} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-3xl bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Operations</h2>
          <button className="text-sm font-medium text-lime-brand">View All</button>
        </div>
        <div className="mt-4 overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-gray-500">
              <tr>
                <th className="p-4 font-medium">Customer Name</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Duration</th>
                <th className="p-4 font-medium">Follow-Up Date</th>
                <th className="p-4 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {operations.map((o) => (
                <tr key={o.name} className="border-t">
                  <td className="p-4">
                    <span className="flex items-center gap-3 font-semibold">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-lime-soft">{o.name[0]}</span>
                      {o.name}
                    </span>
                  </td>
                  <td className="p-4">{o.date}</td>
                  <td className="p-4">{o.duration}</td>
                  <td className="p-4">{o.followUp}</td>
                  <td className="p-4">
                    <span className="flex justify-end gap-3">
                      <Pencil size={16} className="text-sky-500" />
                      <Trash2 size={16} className="text-red-500" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
