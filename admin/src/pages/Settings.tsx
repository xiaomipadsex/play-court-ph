export default function Settings() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">System Settings</h1>
      <div className="bg-white p-6 rounded-lg shadow-md space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Site Name</label>
          <input
            type="text"
            defaultValue="Play Court PH"
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Contact Email</label>
          <input
            type="email"
            defaultValue="support@playcourt.ph"
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
          Save Settings
        </button>
      </div>
    </div>
  )
}
