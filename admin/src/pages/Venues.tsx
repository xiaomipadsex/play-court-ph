import { useState, useEffect } from 'react'
import { venueService } from '../services/venue.service'

export default function Venues() {
  const [venues, setVenues] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchVenues = async () => {
      try {
        const data = await venueService.getAllVenues()
        setVenues(data)
      } catch (error) {
        console.error('Failed to fetch venues', error)
      } finally {
        setLoading(false)
      }
    }

    fetchVenues()
  }, [])

  const handleApprove = async (id: string) => {
    try {
      await venueService.approveVenue(id)
      setVenues(venues.map(v => v._id === id ? { ...v, isApproved: true } : v))
    } catch (error) {
      console.error('Failed to approve venue', error)
    }
  }

  const handleReject = async (id: string) => {
    try {
      await venueService.rejectVenue(id)
      setVenues(venues.filter(v => v._id !== id))
    } catch (error) {
      console.error('Failed to reject venue', error)
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Venue Management</h1>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left">Venue Name</th>
              <th className="px-6 py-3 text-left">Owner</th>
              <th className="px-6 py-3 text-left">Location</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {venues.map((venue) => (
              <tr key={venue._id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4">{venue.name}</td>
                <td className="px-6 py-4">{venue.ownerName}</td>
                <td className="px-6 py-4">{venue.location?.city}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    venue.isApproved
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {venue.isApproved ? 'Approved' : 'Pending'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {!venue.isApproved && (
                    <>
                      <button
                        onClick={() => handleApprove(venue._id)}
                        className="text-green-600 hover:underline"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(venue._id)}
                        className="text-red-600 hover:underline ml-4"
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
