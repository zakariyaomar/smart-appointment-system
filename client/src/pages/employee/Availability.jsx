import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'

const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const initialHours = dayNames.map((day, i) => ({
  day,
  enabled: i < 5,
  start: '09:00',
  end: '17:00',
}))

export default function Availability() {
  const [hours, setHours] = useState(initialHours)
  const [timeOff, setTimeOff] = useState([{ id: 1, from: '2026-12-24', to: '2026-12-26', reason: 'Holiday' }])
  const [form, setForm] = useState({ from: '', to: '', reason: '' })
  const [saved, setSaved] = useState(false)

  const update = (i, patch) => {
    setHours((list) => list.map((h, idx) => (idx === i ? { ...h, ...patch } : h)))
    setSaved(false)
  }

  const invalid = hours.some((h) => h.enabled && h.end <= h.start)
  const addTimeOff = () => {
    if (!form.from || !form.to || form.to < form.from) return
    setTimeOff((list) => [...list, { id: Date.now(), ...form }])
    setForm({ from: '', to: '', reason: '' })
  }

  const input = 'rounded-lg border px-2 py-1.5 text-sm outline-none focus:border-lime-brand disabled:opacity-40'

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold text-forest-800">Availability</h1>

      <section className="rounded-3xl bg-white p-6">
        <h2 className="text-lg font-semibold">Weekly working hours</h2>
        <ul className="mt-4 divide-y">
          {hours.map((h, i) => (
            <li key={h.day} className="flex flex-wrap items-center gap-4 py-3">
              <label className="flex w-40 items-center gap-3 text-sm font-medium">
                <input type="checkbox" checked={h.enabled} onChange={(e) => update(i, { enabled: e.target.checked })} className="h-4 w-4 accent-lime-600" />
                {h.day}
              </label>
              <input type="time" disabled={!h.enabled} value={h.start} onChange={(e) => update(i, { start: e.target.value })} className={input} aria-label={`${h.day} start`} />
              <span className="text-gray-400">to</span>
              <input type="time" disabled={!h.enabled} value={h.end} onChange={(e) => update(i, { end: e.target.value })} className={input} aria-label={`${h.day} end`} />
              {!h.enabled && <span className="text-sm text-gray-400">Unavailable</span>}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center gap-4">
          <button
            disabled={invalid}
            onClick={() => setSaved(true)}
            className="rounded-full bg-lime-brand px-6 py-2.5 text-sm font-semibold text-forest-900 disabled:opacity-40"
          >
            Save changes
          </button>
          {invalid && <span className="text-sm text-red-600">End time must be after start time.</span>}
          {saved && <span className="text-sm text-lime-700">Saved</span>}
        </div>
      </section>

      <section className="rounded-3xl bg-white p-6">
        <h2 className="text-lg font-semibold">Time off</h2>
        <ul className="mt-3 divide-y">
          {timeOff.map((t) => (
            <li key={t.id} className="flex items-center justify-between py-3 text-sm">
              <span>
                <span className="font-semibold">
                  {t.from} → {t.to}
                </span>
                {t.reason && <span className="ml-3 text-gray-500">{t.reason}</span>}
              </span>
              <button onClick={() => setTimeOff((l) => l.filter((x) => x.id !== t.id))} aria-label="Remove time off">
                <Trash2 size={16} className="text-red-500" />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <input type="date" value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} className={input} aria-label="From date" />
          <input type="date" value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })} className={input} aria-label="To date" />
          <input placeholder="Reason (optional)" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className={`${input} w-56`} />
          <button onClick={addTimeOff} className="flex items-center gap-1 rounded-full bg-lime-soft px-4 py-2 text-sm font-semibold">
            <Plus size={14} /> Add
          </button>
        </div>
      </section>
    </div>
  )
}
