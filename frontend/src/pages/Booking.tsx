export default function Booking() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Book a Court</h1>
      <div className="glass rounded-lg p-8">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Date</label>
            <input type="date" className="w-full px-4 py-2 rounded-lg border" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Start Time</label>
              <input type="time" className="w-full px-4 py-2 rounded-lg border" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">End Time</label>
              <input type="time" className="w-full px-4 py-2 rounded-lg border" />
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-pink-600 text-white py-2 rounded-lg font-semibold hover:shadow-lg"
          >
            Proceed to Payment
          </button>
        </form>
      </div>
    </div>
  )
}
