export default function BookingHistory() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Booking History</h1>
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="glass rounded-lg p-6 flex justify-between items-center">
            <div>
              <h3 className="font-semibold">Booking #{i}</h3>
              <p className="text-gray-600">Date: 2024-08-0{i}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">₱500</p>
              <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                Completed
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
