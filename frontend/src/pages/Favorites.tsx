export default function Favorites() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Favorites</h1>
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
  )
}
