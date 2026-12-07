import { useNavigate } from 'react-router-dom'
import { Search, Bell, ChevronDown, Command } from 'lucide-react'
import { roles, roleKeys } from '../config/roles'

export default function Topbar({ role }) {
  const navigate = useNavigate()
  const { user } = roles[role]

  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <label className="flex w-full max-w-sm items-center gap-2 rounded-2xl bg-white p-2 pl-4 shadow-sm">
        <Search size={18} className="text-gray-500" />
        <input
          placeholder="Search..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
        />
        <span className="hidden items-center gap-1 whitespace-nowrap rounded-xl bg-lime-soft px-3 py-2 text-xs font-medium sm:flex">
          <Command size={12} /> + Space
        </span>
      </label>

      <div className="flex items-center gap-3">
        <label className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 text-xs text-gray-500 shadow-sm">
          Demo view
          <select
            value={role}
            onChange={(e) => navigate(`/${e.target.value}`)}
            className="rounded-lg bg-lime-soft px-2 py-1 text-sm font-medium text-forest-900 outline-none"
          >
            {roleKeys.map((k) => (
              <option key={k} value={k}>
                {roles[k].label}
              </option>
            ))}
          </select>
        </label>
        <button className="grid h-11 w-11 place-items-center rounded-2xl bg-white shadow-sm" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <div className="flex items-center gap-3 rounded-2xl bg-white p-1.5 pr-3 shadow-sm">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-lime-brand font-semibold text-forest-900">
            {user.name[0]}
          </span>
          <div className="hidden text-left leading-tight sm:block">
            <p className="text-sm font-semibold">{user.name}</p>
            <p className="text-xs text-gray-400">{user.handle}</p>
          </div>
          <ChevronDown size={16} className="text-gray-500" />
        </div>
      </div>
    </header>
  )
}
