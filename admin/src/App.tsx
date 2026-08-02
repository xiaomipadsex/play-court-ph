import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import AdminLayout from './components/Layout/AdminLayout'

// Pages
import Dashboard from './pages/Dashboard'
import Users from './pages/Users'
import Venues from './pages/Venues'
import Bookings from './pages/Bookings'
import Payments from './pages/Payments'
import Reports from './pages/Reports'
import Settings from './pages/Settings'

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/venues" element={<Venues />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
