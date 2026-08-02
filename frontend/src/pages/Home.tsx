export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
          Find Your Perfect Court
        </h1>
        <p className="text-xl text-gray-600">Book sports courts in the Philippines easily</p>
      </div>

      {/* Search Section */}
      <div className="glass rounded-lg p-8 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Search location..."
            className="px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
          <select className="px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-600">
            <option>Select Sport</option>
            <option>Pickleball</option>
            <option>Badminton</option>
            <option>Table Tennis</option>
            <option>Lawn Tennis</option>
            <option>Basketball</option>
            <option>Volleyball</option>
          </select>
          <input
            type="date"
            className="px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>
        <button className="w-full mt-4 bg-gradient-to-r from-indigo-600 to-pink-600 text-white py-2 rounded-lg font-semibold hover:shadow-lg">
          Search Courts
        </button>
      </div>

      {/* Featured Courts */}
      <div>
        <h2 className="text-3xl font-bold mb-6">Featured Courts</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass rounded-lg overflow-hidden hover:shadow-xl">
              <div className="bg-gradient-to-r from-indigo-400 to-pink-400 h-48"></div>
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">Court {i}</h3>
                <p className="text-gray-600 mb-4">Prime location with excellent amenities</p>
                <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
