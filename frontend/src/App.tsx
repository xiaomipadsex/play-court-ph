import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useEffect } from 'react'

// Layouts
import MainLayout from './components/Layout/MainLayout'

// Pages
import Home from './pages/Home'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import Search from './pages/Search'
import CourtDetails from './pages/CourtDetails'
import Booking from './pages/Booking'
import Payment from './pages/Payment'
import BookingHistory from './pages/BookingHistory'
import Profile from './pages/Profile'
import Favorites from './pages/Favorites'
import Reviews from './pages/Reviews'

function App() {
  useEffect(() => {
    // Initialize app
    console.log('App initialized')
  }, [])

  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Main Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/court/:id" element={<CourtDetails />} />
          <Route path="/booking/:courtId" element={<Booking />} />
          <Route path="/payment/:bookingId" element={<Payment />} />
          <Route path="/booking-history" element={<BookingHistory />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/reviews/:courtId" element={<Reviews />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
