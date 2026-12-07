import { Search } from 'lucide-react'

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-3xl font-semibold text-forest-800">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function SearchBox({ value, onChange, placeholder }) {
  return (
    <label className="flex w-full max-w-xs items-center gap-2 rounded-2xl bg-white px-4 py-2.5 shadow-sm">
      <Search size={16} className="text-gray-500" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm outline-none"
      />
    </label>
  )
}

export function StatTile({ label, value, hint }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-forest-800">{value}</p>
      {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
    </div>
  )
}

export function Status({ loading, error, empty, children }) {
  if (loading) return <p className="rounded-3xl bg-white p-8 text-sm text-gray-500">Loading…</p>
  if (error) return <p className="rounded-3xl bg-white p-8 text-sm text-red-600">{error}</p>
  if (empty) return <p className="rounded-3xl bg-white p-8 text-sm text-gray-500">{empty}</p>
  return children
}

export const SampleNote = () => (
  <p className="text-xs text-gray-400">Sample data. This will show real figures once payments and bookings are connected.</p>
)

export const th = 'px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-400'
export const td = 'px-5 py-4 text-sm'
