import { useState } from 'react'
import { Pencil, Plus } from 'lucide-react'
import { useAuth } from '../../lib/auth'
import { apiFetch, useApi } from '../../lib/api'
import { money } from '../../lib/format'
import { PageHeader, StatTile, Status, td, th } from '../../components/AdminUi'

const empty = { name: '', description: '', durationMinutes: 30, priceDollars: '', depositDollars: '' }
const input = 'w-full rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-lime-brand'
const toCents = (dollars) => Math.round(Number(dollars) * 100)

function ServiceForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    const priceCents = toCents(form.priceDollars)
    const depositCents = toCents(form.depositDollars || 0)
    if (!(priceCents >= 0) || !(depositCents >= 0)) return setError('Enter valid prices.')
    if (depositCents > priceCents) return setError('Deposit cannot be higher than the price.')

    setBusy(true)
    try {
      await onSave({
        name: form.name.trim(),
        description: form.description.trim() || null,
        durationMinutes: Number(form.durationMinutes),
        priceCents,
        depositCents,
      })
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-3 rounded-3xl bg-white p-5 sm:grid-cols-2">
      <label className="space-y-1 text-sm font-medium sm:col-span-2">
        Name
        <input required value={form.name} onChange={set('name')} className={input} />
      </label>
      <label className="space-y-1 text-sm font-medium sm:col-span-2">
        Description
        <input value={form.description} onChange={set('description')} className={input} />
      </label>
      <label className="space-y-1 text-sm font-medium">
        Duration (minutes)
        <input required type="number" min="5" max="480" value={form.durationMinutes} onChange={set('durationMinutes')} className={input} />
      </label>
      <label className="space-y-1 text-sm font-medium">
        Price ($)
        <input required type="number" min="0" step="0.01" value={form.priceDollars} onChange={set('priceDollars')} className={input} />
      </label>
      <label className="space-y-1 text-sm font-medium">
        Deposit ($)
        <input type="number" min="0" step="0.01" value={form.depositDollars} onChange={set('depositDollars')} className={input} />
      </label>
      <div className="flex items-end justify-end gap-3">
        <button type="button" onClick={onCancel} className="text-sm text-gray-600">
          Cancel
        </button>
        <button disabled={busy} className="rounded-full bg-lime-brand px-6 py-2.5 text-sm font-semibold text-forest-900 disabled:opacity-60">
          Save
        </button>
      </div>
      {error && <p className="text-sm text-red-600 sm:col-span-2">{error}</p>}
    </form>
  )
}

export default function AdminServices() {
  const { token } = useAuth()
  const { data, error, loading, reload } = useApi('/api/admin/services', token)
  const [editing, setEditing] = useState(null)
  const [actionError, setActionError] = useState('')

  const services = data?.services ?? []

  const save = async (body) => {
    const isNew = editing === 'new'
    await apiFetch(isNew ? '/api/admin/services' : `/api/admin/services/${editing.id}`, {
      token,
      method: isNew ? 'POST' : 'PATCH',
      body,
    })
    setEditing(null)
    reload()
  }

  const toggle = async (s) => {
    setActionError('')
    try {
      await apiFetch(`/api/admin/services/${s.id}`, { token, method: 'PATCH', body: { active: !s.active } })
      reload()
    } catch (err) {
      setActionError(err.message)
    }
  }

  const startEdit = (s) =>
    setEditing({
      id: s.id,
      initial: {
        name: s.name,
        description: s.description ?? '',
        durationMinutes: s.durationMinutes,
        priceDollars: (s.priceCents / 100).toFixed(2),
        depositDollars: (s.depositCents / 100).toFixed(2),
      },
    })

  return (
    <div className="space-y-4">
      <PageHeader
        title="Services"
        subtitle="What customers can book. Inactive services are hidden from the website."
        action={
          <button onClick={() => setEditing('new')} className="flex items-center gap-2 rounded-2xl bg-lime-brand px-5 py-3 text-sm font-semibold text-forest-900 shadow-sm">
            <Plus size={16} /> Add service
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Total services" value={services.length} />
        <StatTile label="Active" value={services.filter((s) => s.active).length} />
        <StatTile label="Average price" value={services.length ? money(services.reduce((n, s) => n + s.priceCents, 0) / services.length) : '-'} />
      </div>

      {editing && (
        <ServiceForm key={editing === 'new' ? 'new' : editing.id} initial={editing === 'new' ? empty : editing.initial} onSave={save} onCancel={() => setEditing(null)} />
      )}
      {actionError && <p className="text-sm text-red-600">{actionError}</p>}

      <Status loading={loading} error={error} empty={!loading && !error && services.length === 0 && 'No services yet. Add your first one.'}>
        <div className="overflow-x-auto rounded-3xl bg-white">
          <table className="w-full min-w-[680px]">
            <thead className="border-b">
              <tr>
                <th className={th}>Service</th>
                <th className={th}>Duration</th>
                <th className={th}>Price</th>
                <th className={th}>Deposit</th>
                <th className={th}>Bookings</th>
                <th className={th}>Status</th>
                <th className={th} />
              </tr>
            </thead>
            <tbody className="divide-y">
              {services.map((s) => (
                <tr key={s.id}>
                  <td className={td}>
                    <p className="font-semibold">{s.name}</p>
                    <p className="text-xs text-gray-500">{s.description}</p>
                  </td>
                  <td className={td}>{s.durationMinutes} min</td>
                  <td className={td}>{money(s.priceCents)}</td>
                  <td className={td}>{money(s.depositCents)}</td>
                  <td className={td}>{s._count.appointments}</td>
                  <td className={td}>
                    <button
                      onClick={() => toggle(s)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${s.active ? 'bg-lime-soft text-lime-700' : 'bg-gray-100 text-gray-500'}`}
                    >
                      {s.active ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className={td}>
                    <button onClick={() => startEdit(s)} aria-label={`Edit ${s.name}`} className="grid h-8 w-8 place-items-center rounded-lg hover:bg-gray-100">
                      <Pencil size={16} />
                    </button>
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
