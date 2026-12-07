import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function Layout({ role }) {
  return (
    <div className="flex min-h-screen gap-4 p-4">
      <Sidebar role={role} />
      <div className="min-w-0 flex-1 space-y-4">
        <Topbar role={role} />
        <Outlet />
      </div>
    </div>
  )
}
