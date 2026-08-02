export default function Reviews() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Reviews</h1>
      <div className="glass rounded-lg p-8 mb-8">
        <h2 className="text-xl font-semibold mb-4">Write a Review</h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  type="button"
                  className="text-2xl hover:text-yellow-400"
                >
                  ⭐
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Comment</label>
            <textarea
              className="w-full px-4 py-2 rounded-lg border"
              rows={4}
              placeholder="Share your experience..."
            ></textarea>
          </div>
          <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
            Submit Review
          </button>
        </form>
      </div>

      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="glass rounded-lg p-4">
            <div className="flex justify-between mb-2">
              <span className="font-semibold">User {i}</span>
              <span>{'⭐'.repeat(5)}</span>
            </div>
            <p className="text-gray-600">Great court, excellent service and facilities!</p>
          </div>
        ))}
      </div>
    </div>
  )
}
