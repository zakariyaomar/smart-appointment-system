import { NavLink } from 'react-router-dom'
import { LogOut, Plus } from 'lucide-react'
import { roles, footerNav } from '../config/roles'

function Item({ role, path, label, icon: Icon }) {
  return (
    <NavLink
      to={path ? `/${role}/${path}` : `/${role}`}
      end={!path}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
          isActive ? 'bg-lime-brand font-semibold text-forest-900' : 'text-white/70 hover:bg-white/10'
        }`
      }
    >
      <Icon size={18} />
      {label}
    </NavLink>
  )
}

export default function Sidebar({ role }) {
  const { user, main, manage, label } = roles[role]
  return (
    <aside className="hidden w-64 shrink-0 flex-col rounded-3xl bg-gradient-to-b from-forest-800 to-forest-900 p-4 text-white lg:flex">
      <div className="flex items-center gap-2 px-2 py-3 text-xl font-semibold">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-lime-brand text-forest-900">
          <Plus size={20} strokeWidth={3} />
        </span>
        Bookwise
      </div>
      <span className="mx-2 w-fit rounded-full bg-white/10 px-3 py-1 text-xs text-lime-brand">{label}</span>

      <p className="mt-6 px-3 text-xs text-white/50">Navigation</p>
      <nav className="mt-2 space-y-1">
        {main.map((i) => (
          <Item key={i.path} role={role} {...i} />
        ))}
      </nav>

      <p className="mt-6 px-3 text-xs text-white/50">Manage</p>
      <nav className="mt-2 space-y-1">
        {manage.map((i) => (
          <Item key={i.path} role={role} {...i} />
        ))}
      </nav>

      <div className="mt-auto space-y-1">
        {footerNav.map((i) => (
          <Item key={i.path} role={role} {...i} />
        ))}
        <div className="mt-3 flex items-center gap-3 rounded-xl bg-white/5 p-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-lime-brand font-semibold text-forest-900">
            {user.name[0]}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="text-xs text-white/50">{user.title}</p>
          </div>
          <LogOut size={16} className="text-white/60" />
        </div>
      </div>
    </aside>
  )
}
