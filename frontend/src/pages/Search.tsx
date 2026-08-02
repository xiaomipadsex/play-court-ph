export default function Search() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Search Courts</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <input type="text" placeholder="Location" className="px-4 py-2 rounded-lg border" />
        <select className="px-4 py-2 rounded-lg border">
          <option>All Sports</option>
          <option>Pickleball</option>
          <option>Badminton</option>
        </select>
        <input type="date" className="px-4 py-2 rounded-lg border" />
        <button className="bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
          Filter
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Search results will go here */}
        <p className="text-gray-500">Loading results...</p>
      </div>
    </div>
  )
}
