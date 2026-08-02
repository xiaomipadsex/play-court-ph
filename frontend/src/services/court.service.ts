import apiClient from './api'

export const courtService = {
  getAllCourts: async (params?: any) => {
    const response = await apiClient.get('/api/courts', { params })
    return response.data
  },

  getCourtById: async (id: string) => {
    const response = await apiClient.get(`/api/courts/${id}`)
    return response.data
  },

  searchCourts: async (query: string, filters?: any) => {
    const response = await apiClient.get('/api/courts/search', {
      params: { q: query, ...filters },
    })
    return response.data
  },

  getCourtAvailability: async (courtId: string, date: string) => {
    const response = await apiClient.get(
      `/api/courts/${courtId}/availability`,
      { params: { date } }
    )
    return response.data
  },
}
