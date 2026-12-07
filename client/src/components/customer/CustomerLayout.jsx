import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Bell, Bot, CalendarPlus, ChevronDown, CreditCard, LogOut, Settings, UserRound, CalendarDays } from 'lucide-react'
import { useAuth } from '../../lib/auth'

const nav = [
  { to: '/customer', label: 'My Bookings', icon: CalendarDays, end: true },
  { to: '/customer/book', label: 'Book Appointment', icon: CalendarPlus },
  { to: '/customer/assistant', label: 'Health Assistant', icon: Bot },
  { to: '/customer/payments', label: 'Payment History', icon: CreditCard },
  { to: '/customer/notifications', label: 'Notifications', icon: Bell },
  { to: '/customer/settings', label: 'Settings', icon: Settings },
]

// Re-tints the shared lime tokens so the existing booking pages match this blue layout
const blueTheme = {
  '--color-lime-brand': '#2563eb',
  '--color-lime-soft': '#dbeafe',
  '--color-lime-700': '#1d4ed8',
  '--color-forest-900': '#ffffff',
  '--color-forest-800': '#0f172a',
}

export default function CustomerLayout() {
  const { user: session, signOut } = useAuth()
  const navigate = useNavigate()
  const [menu, setMenu] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const close = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenu(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const logout = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <div style={blueTheme} className="min-h-screen bg-slate-100 p-3 text-slate-900 sm:p-6">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white shadow-sm">
        <header className="flex items-center justify-between gap-3 border-b border-slate-100 p-4 sm:p-5">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-blue-50 text-blue-600">
              <UserRound size={22} />
            </span>
            <span className="text-xl font-bold sm:text-2xl">Customer Dashboard</span>
          </Link>

          <div ref={menuRef} className="relative">
            <button
              onClick={() => setMenu(!menu)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50"
            >
              My Profile <ChevronDown size={16} />
            </button>
            {menu && (
              <div className="absolute right-0 z-10 mt-2 w-48 rounded-xl border border-slate-100 bg-white p-1 shadow-lg">
                <p className="truncate px-3 py-2 text-xs text-slate-500">{session.email}</p>
                <Link to="/customer/profile" onClick={() => setMenu(false)} className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-50">
                  My Profile
                </Link>
                <button onClick={logout} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50">
                  <LogOut size={14} /> Log out
                </button>
              </div>
            )}
          </div>
        </header>

        <div className="grid md:grid-cols-[14rem_1fr]">
          <nav className="flex gap-1 overflow-x-auto bg-blue-50/60 p-3 md:flex-col md:rounded-bl-3xl md:p-4">
            {nav.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium whitespace-nowrap transition ${
                    isActive ? 'bg-blue-100 text-blue-700' : 'text-slate-700 hover:bg-blue-50'
                  }`
                }
              >
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
          </nav>

          <main className="min-w-0 p-4 sm:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
