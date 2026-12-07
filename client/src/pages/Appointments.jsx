import { useMemo, useState } from 'react'
import {
  Plus,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Download,
  Search,
  Clock,
  Users,
  MoreHorizontal,
  Repeat,
} from 'lucide-react'
import { initialEvents, staff } from '../data/mock'

const HOUR_START = 8
const HOUR_END = 18
const ROW = 64
const hours = Array.from({ length: HOUR_END - HOUR_START }, (_, i) => HOUR_START + i)

const colors = {
  purple: 'border-violet-400 bg-violet-50 text-violet-700',
  yellow: 'border-yellow-400 bg-yellow-50 text-yellow-700',
  green: 'border-lime-400 bg-lime-50 text-lime-700',
  red: 'border-red-300 bg-red-50 text-red-600',
  blue: 'border-sky-400 bg-sky-50 text-sky-700',
  solid: 'border-transparent bg-gradient-to-b from-lime-brand to-green-700 text-white',
}

const dayLabels = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']

function mondayOf(date) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7))
  return d
}

function fmt(h) {
  const hh = Math.floor(h)
  const mm = Math.round((h - hh) * 60)
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`
}

function parse(t) {
  const [h, m] = t.split(':').map(Number)
  return h + m / 60
}

function MiniCalendar({ weekStart, today }) {
  const first = new Date(weekStart.getFullYear(), weekStart.getMonth(), 1)
  const offset = (first.getDay() + 6) % 7
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
  const cells = [...Array(offset).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekEnd.getDate() + 6)
  const inWeek = (n) => {
    if (!n) return false
    const d = new Date(first.getFullYear(), first.getMonth(), n)
    return d >= weekStart && d <= weekEnd
  }
  const isToday = (n) =>
    n && today.getFullYear() === first.getFullYear() && today.getMonth() === first.getMonth() && today.getDate() === n

  return (
    <div className="grid grid-cols-7 gap-y-1 text-center text-xs">
      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
        <span key={d} className="py-2 font-medium text-gray-700">
          {d}
        </span>
      ))}
      {cells.map((n, i) => (
        <span
          key={i}
          className={`mx-auto grid h-8 w-8 place-items-center rounded-full ${
            isToday(n)
              ? 'bg-lime-brand font-semibold text-forest-900'
              : inWeek(n)
                ? 'bg-lime-soft'
                : 'text-gray-600'
          }`}
        >
          {n}
        </span>
      ))}
    </div>
  )
}

export default function Appointments({ title = 'Appointments', showStaffList = true }) {
  const [now] = useState(() => new Date())
  const [weekStart, setWeekStart] = useState(() => mondayOf(now))
  const [events, setEvents] = useState(initialEvents)
  const [selectedId, setSelectedId] = useState(6)
  const [draft, setDraft] = useState(null)

  const selected = events.find((e) => e.id === selectedId)
  const nowHour = now.getHours() + now.getMinutes() / 60
  const showNow = nowHour >= HOUR_START && nowHour <= HOUR_END

  const days = useMemo(
    () =>
      dayLabels.map((label, i) => {
        const d = new Date(weekStart)
        d.setDate(d.getDate() + i)
        return { label, date: d }
      }),
    [weekStart],
  )

  const monthLabel = weekStart.toLocaleString('en-US', { month: 'long', year: 'numeric' })
  const shiftWeek = (n) =>
    setWeekStart((w) => {
      const d = new Date(w)
      d.setDate(d.getDate() + n * 7)
      return d
    })

  const openEvent = (e) => {
    setSelectedId(e.id)
    setDraft({ title: e.title, start: fmt(e.start), end: fmt(e.end) })
  }

  const save = () => {
    const start = parse(draft.start)
    const end = parse(draft.end)
    if (!draft.title.trim() || end <= start) return
    setEvents((list) => list.map((e) => (e.id === selectedId ? { ...e, title: draft.title.trim(), start, end } : e)))
    setDraft(null)
  }

  const pill = 'flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm shadow-sm'

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold text-forest-800">{title}</h1>
        <button className="flex items-center gap-2 rounded-2xl bg-lime-brand px-5 py-3 text-sm font-semibold text-forest-900 shadow-sm">
          <Plus size={16} /> New appointment
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button className={pill}>
          <SlidersHorizontal size={16} /> Filter
        </button>
        <button className={pill}>Weekly</button>
        <button className={pill}>
          <Download size={16} /> Download Data
        </button>
        <span className="flex-1" />
        <button className={pill} aria-label="Search">
          <Search size={16} />
        </button>
      </div>

      <div className="grid overflow-hidden rounded-3xl bg-white xl:grid-cols-[20rem_1fr]">
        <aside className="border-b p-5 xl:border-b-0 xl:border-r">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Appointment Calendar</h2>
            <span className="flex gap-1">
              <button onClick={() => shiftWeek(-1)} className="grid h-6 w-6 place-items-center rounded-full bg-lime-soft" aria-label="Previous week">
                <ChevronLeft size={14} />
              </button>
              <button onClick={() => shiftWeek(1)} className="grid h-6 w-6 place-items-center rounded-full bg-lime-soft" aria-label="Next week">
                <ChevronRight size={14} />
              </button>
            </span>
          </div>
          <div className="mt-3">
            <MiniCalendar weekStart={weekStart} today={now} />
          </div>

          {showStaffList && (
            <>
              <div className="mt-6 flex items-center justify-between border-t pt-5">
                <h2 className="font-semibold">Staff Appointment List</h2>
                <MoreHorizontal size={16} className="text-gray-400" />
              </div>
              <ul className="mt-3 divide-y">
                {staff.map((s) => (
                  <li key={s.name} className="flex items-center gap-3 py-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-lime-soft font-semibold">{s.name[4]}</span>
                    <div className="min-w-0 flex-1 text-sm">
                      <p className="truncate font-semibold">{s.name}</p>
                      <p className="text-xs text-lime-700">{s.specialty}</p>
                    </div>
                    <span className="flex items-center gap-1 text-xs text-gray-600">
                      <Clock size={12} /> {s.time}
                    </span>
                  </li>
                ))}
              </ul>
              <button className="mt-3 w-full rounded-full bg-gradient-to-b from-lime-brand to-green-600 py-3 text-sm font-semibold text-forest-900">
                See All
              </button>
            </>
          )}
        </aside>

        <section className="relative min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b p-4">
            <div className="flex items-center gap-3">
              <h2 className="font-semibold">{monthLabel}</h2>
              <button onClick={() => setWeekStart(mondayOf(now))} className="rounded-full border border-lime-brand px-3 py-1 text-xs text-lime-700">
                Today
              </button>
              <button onClick={() => shiftWeek(-1)} aria-label="Previous week">
                <ChevronLeft size={16} />
              </button>
              <button onClick={() => shiftWeek(1)} aria-label="Next week">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="relative overflow-x-auto">
            <div className="min-w-[760px]">
              <div className="grid grid-cols-[4rem_repeat(7,1fr)] border-b text-center text-xs text-gray-400">
                <span className="py-3">GMT+3</span>
                {days.map((d) => (
                  <span key={d.label} className="py-3">
                    {d.label} {d.date.getDate()}
                  </span>
                ))}
              </div>

              <div className="relative grid grid-cols-[4rem_repeat(7,1fr)]">
                <div>
                  {hours.map((h) => (
                    <div key={h} style={{ height: ROW }} className="pr-2 pt-1 text-right text-xs text-gray-400">
                      {h > 12 ? h - 12 : h} {h >= 12 ? 'PM' : 'AM'}
                    </div>
                  ))}
                </div>

                {days.map((d, di) => (
                  <div key={d.label} className="relative border-l" style={{ height: ROW * hours.length }}>
                    {hours.map((h) => (
                      <div key={h} style={{ height: ROW }} className="border-b border-gray-100" />
                    ))}
                    {events
                      .filter((e) => e.day === di)
                      .map((e) => (
                        <button
                          key={e.id}
                          onClick={() => openEvent(e)}
                          style={{ top: (e.start - HOUR_START) * ROW + 2, height: (e.end - e.start) * ROW - 4 }}
                          className={`absolute inset-x-1 overflow-hidden rounded-xl border p-2 text-left text-xs transition hover:shadow-md ${colors[e.color]} ${
                            e.id === selectedId ? 'ring-2 ring-lime-brand/60' : ''
                          }`}
                        >
                          <p className="truncate font-semibold">{e.title}</p>
                          <p className="opacity-80">
                            {fmt(e.start)} - {fmt(e.end)}
                          </p>
                        </button>
                      ))}
                  </div>
                ))}

                {showNow && (
                  <div
                    className="pointer-events-none absolute right-0 left-[4rem] border-t border-dashed border-lime-brand"
                    style={{ top: (nowHour - HOUR_START) * ROW }}
                  >
                    <span className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-lime-brand" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {draft && selected && (
            <div className="absolute top-28 right-6 z-10 w-72 rounded-2xl border bg-white p-4 shadow-xl">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">Edit Schedule</h3>
                <MoreHorizontal size={16} className="text-gray-400" />
              </div>
              <input
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className="mt-3 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-lime-brand"
                aria-label="Title"
              />
              <div className="mt-3 flex items-center gap-2 text-sm">
                <Clock size={16} className="text-gray-500" />
                <input type="time" value={draft.start} onChange={(e) => setDraft({ ...draft, start: e.target.value })} className="rounded-lg border px-2 py-1" />
                <Repeat size={14} className="text-gray-400" />
                <input type="time" value={draft.end} onChange={(e) => setDraft({ ...draft, end: e.target.value })} className="rounded-lg border px-2 py-1" />
              </div>
              <p className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                <Users size={14} /> 1 Going, 1 Awaiting
              </p>
              <div className="mt-4 flex items-center justify-end gap-3">
                <button onClick={() => setDraft(null)} className="text-sm text-gray-600">
                  Cancel
                </button>
                <button onClick={save} className="rounded-full bg-lime-brand px-5 py-2 text-sm font-semibold text-forest-900">
                  Save
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
