import { CalendarCheck, CheckCheck, Hourglass, Clock3 } from 'lucide-react'
import { todaySchedule } from '../../data/mock'
import StatusBadge from '../../components/StatusBadge'

const stats = [
  { label: "Today's appointments", value: todaySchedule.length, icon: CalendarCheck },
  { label: 'Awaiting confirmation', value: todaySchedule.filter((t) => t.status === 'PENDING').length, icon: Hourglass },
  { label: 'Completed this week', value: 18, icon: CheckCheck },
  { label: 'Booked hours', value: '26h', icon: Clock3 },
]

export default function EmployeeDashboard() {
  return (
    <div className="space-y-4">
      <section className="rounded-3xl bg-gradient-to-br from-black via-forest-900 to-[#2d4a12] p-6 text-white">
        <h1 className="text-2xl font-semibold">Good day, Dr. Amina</h1>
        <p className="mt-1 text-sm text-white/60">Here is your schedule and workload at a glance.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <span className="flex items-center gap-2 text-white/90">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/15">
                  <Icon size={16} />
                </span>
                {label}
              </span>
              <p className="mt-4 text-3xl font-semibold">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-white p-6">
        <h2 className="text-lg font-semibold">Today's schedule</h2>
        <ul className="mt-4 divide-y">
          {todaySchedule.map((t) => (
            <li key={t.id} className="flex flex-wrap items-center gap-4 py-4">
              <span className="w-16 font-semibold text-lime-700">{t.time}</span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{t.customer}</p>
                <p className="text-sm text-gray-500">{t.service}</p>
              </div>
              <StatusBadge status={t.status} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
