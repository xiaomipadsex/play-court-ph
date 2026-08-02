import apiClient from './api'

export const venueService = {
  getAllVenues: async () => {
    const response = await apiClient.get('/api/venues')
    return response.data
  },

  approveVenue: async (id: string) => {
    const response = await apiClient.put(`/api/venues/${id}/approve`)
    return response.data
  },

  rejectVenue: async (id: string) => {
    const response = await apiClient.put(`/api/venues/${id}/reject`)
    return response.data
  },

  getVenueDetails: async (id: string) => {
    const response = await apiClient.get(`/api/venues/${id}`)
    return response.data
  },
}
