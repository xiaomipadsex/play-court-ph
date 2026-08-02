export default function CourtDetails() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Court Details</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="bg-gray-200 h-96 rounded-lg mb-4"></div>
          {/* Gallery component */}
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">Premium Court</h2>
          <p className="text-gray-600 mb-4">Best court in the area with excellent facilities</p>
          <div className="space-y-4">
            <p><strong>Price:</strong> ₱500/hour</p>
            <p><strong>Location:</strong> Metro Manila</p>
            <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
