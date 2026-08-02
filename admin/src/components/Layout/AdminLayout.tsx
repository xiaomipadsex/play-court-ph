import { Outlet } from 'react-router-dom'
import { Sidebar } from '../Sidebar'

export default function AdminLayout() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-gray-50">
        <Outlet />
      </main>
    </div>
  )
}
