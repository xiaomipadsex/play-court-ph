export function Navigation() {
  return (
    <nav className="glass sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
            🏐 Play Court PH
          </div>
          <div className="flex gap-4">
            <a href="/" className="hover:text-indigo-600">Home</a>
            <a href="/search" className="hover:text-indigo-600">Search</a>
            <a href="/booking-history" className="hover:text-indigo-600">Bookings</a>
            <a href="/profile" className="hover:text-indigo-600">Profile</a>
          </div>
        </div>
      </div>
    </nav>
  )
}
