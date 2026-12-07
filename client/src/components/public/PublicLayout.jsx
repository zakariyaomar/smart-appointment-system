import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { HeartPulse, Menu, X } from 'lucide-react'
import { homePathFor, useAuth } from '../../lib/auth'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/doctors', label: 'Doctors' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
]

const year = new Date().getFullYear()

const navLink = ({ isActive }) =>
  `text-sm font-medium transition hover:text-blue-600 ${isActive ? 'text-blue-600' : 'text-slate-800'}`

export default function PublicLayout() {
  const [open, setOpen] = useState(false)
  const { user: session, signOut } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const dashboard = homePathFor(session?.role)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  const logout = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-white">
              <HeartPulse size={20} />
            </span>
            MediBook
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={navLink}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            {session ? (
              <>
                <Link to={dashboard} className="text-sm font-medium text-slate-800 hover:text-blue-600">
                  My Dashboard
                </Link>
                <button onClick={logout} className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-medium hover:bg-slate-200">
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="rounded-xl bg-slate-100 px-5 py-2 text-sm font-medium hover:bg-slate-200">
                  Login
                </Link>
                <Link to="/signup" className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div onClick={() => setOpen(false)} className="space-y-3 border-t border-slate-100 px-4 py-4 md:hidden">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={(s) => `block ${navLink(s)}`}>
                {l.label}
              </NavLink>
            ))}
            <Link to="/book" className="block text-sm font-medium text-blue-600">
              Book Appointment
            </Link>
            {session ? (
              <>
                <Link to={dashboard} className="block text-sm font-medium">
                  My Dashboard
                </Link>
                <button onClick={logout} className="text-sm font-medium">
                  Log out
                </button>
              </>
            ) : (
              <div className="flex gap-2">
                <Link to="/login" className="rounded-xl bg-slate-100 px-5 py-2 text-sm font-medium">
                  Login
                </Link>
                <Link to="/signup" className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-slate-500">
          <span>© {year} MediBook. All rights reserved.</span>
          <div className="flex gap-5">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="hover:text-blue-600">
                {l.label}
              </Link>
            ))}
            <Link to="/book" className="hover:text-blue-600">
              Book Appointment
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
