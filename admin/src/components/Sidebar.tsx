import { NavLink } from 'react-router-dom'

export function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4">
      <div className="text-2xl font-bold mb-8">
        🎯 Play Court Admin
      </div>
      <nav className="space-y-2">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `block px-4 py-2 rounded-lg ${
              isActive ? 'bg-indigo-600' : 'hover:bg-gray-800'
            }`
          }
        >
          📊 Dashboard
        </NavLink>
        <NavLink
          to="/users"
          className={({ isActive }) =>
            `block px-4 py-2 rounded-lg ${
              isActive ? 'bg-indigo-600' : 'hover:bg-gray-800'
            }`
          }
        >
          👥 Users
        </NavLink>
        <NavLink
          to="/venues"
          className={({ isActive }) =>
            `block px-4 py-2 rounded-lg ${
              isActive ? 'bg-indigo-600' : 'hover:bg-gray-800'
            }`
          }
        >
          🏟️ Venues
        </NavLink>
        <NavLink
          to="/bookings"
          className={({ isActive }) =>
            `block px-4 py-2 rounded-lg ${
              isActive ? 'bg-indigo-600' : 'hover:bg-gray-800'
            }`
          }
        >
          📅 Bookings
        </NavLink>
        <NavLink
          to="/payments"
          className={({ isActive }) =>
            `block px-4 py-2 rounded-lg ${
              isActive ? 'bg-indigo-600' : 'hover:bg-gray-800'
            }`
          }
        >
          💳 Payments
        </NavLink>
        <NavLink
          to="/reports"
          className={({ isActive }) =>
            `block px-4 py-2 rounded-lg ${
              isActive ? 'bg-indigo-600' : 'hover:bg-gray-800'
            }`
          }
        >
          📈 Reports
        </NavLink>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `block px-4 py-2 rounded-lg ${
              isActive ? 'bg-indigo-600' : 'hover:bg-gray-800'
            }`
          }
        >
          ⚙️ Settings
        </NavLink>
      </nav>
    </aside>
  )
}
