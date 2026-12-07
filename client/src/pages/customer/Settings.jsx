import { useState } from 'react'
import { useAuth } from '../../lib/auth'

const field = 'w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500'

export default function CustomerSettings() {
  const { user, updateProfile } = useAuth()
  const [form, setForm] = useState({ name: user.name, phone: user.phone ?? '' })
  const [reminders, setReminders] = useState(true)
  const [status, setStatus] = useState({ type: '', text: '' })

  const change = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value })
    setStatus({ type: '', text: '' })
  }

  const submit = async (e) => {
    e.preventDefault()
    try {
      await updateProfile({ name: form.name, phone: form.phone || null })
      setStatus({ type: 'ok', text: 'Settings saved.' })
    } catch (err) {
      setStatus({ type: 'error', text: err.message })
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md space-y-4">
      <h1 className="text-xl font-bold">Settings</h1>
      <label className="block space-y-1 text-sm font-medium">
        Full name
        <input required value={form.name} onChange={change('name')} className={field} />
      </label>
      <label className="block space-y-1 text-sm font-medium">
        Email
        <input disabled value={user.email} className={`${field} bg-slate-50 text-slate-500`} />
      </label>
      <label className="block space-y-1 text-sm font-medium">
        Phone
        <input value={form.phone} onChange={change('phone')} className={field} />
      </label>
      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" checked={reminders} onChange={(e) => setReminders(e.target.checked)} className="h-4 w-4 accent-blue-600" />
        Send me appointment reminders
      </label>
      <button className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700">Save changes</button>
      {status.text && <p className={`text-sm ${status.type === 'ok' ? 'text-emerald-600' : 'text-red-600'}`}>{status.text}</p>}
    </form>
  )
}
