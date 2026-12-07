import { Bell, CalendarCheck, CalendarClock, CreditCard } from 'lucide-react'

const items = [
  { id: 1, icon: CalendarCheck, text: 'Your Dental Cleaning appointment is confirmed.', when: '2 hours ago', tone: 'bg-emerald-50 text-emerald-600' },
  { id: 2, icon: CalendarClock, text: 'Reminder: you have an appointment in 2 days at 10:00.', when: 'Yesterday', tone: 'bg-blue-50 text-blue-600' },
  { id: 3, icon: CreditCard, text: 'Deposit payment received. Thank you!', when: '3 days ago', tone: 'bg-amber-50 text-amber-600' },
  { id: 4, icon: Bell, text: 'Welcome to MediBook. Book your first appointment today.', when: 'Last week', tone: 'bg-slate-100 text-slate-600' },
]

export default function Notifications() {
  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold">Notifications</h1>
      <ul className="space-y-3">
        {items.map(({ id, icon: Icon, text, when, tone }) => (
          <li key={id} className="flex items-center gap-4 rounded-2xl border border-slate-100 p-4">
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${tone}`}>
              <Icon size={20} />
            </span>
            <div>
              <p className="text-sm font-medium">{text}</p>
              <p className="text-xs text-slate-500">{when}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
