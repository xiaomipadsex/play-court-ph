import apiClient from './api'

export const bookingService = {
  createBooking: async (bookingData: any) => {
    const response = await apiClient.post('/api/bookings', bookingData)
    return response.data
  },

  getMyBookings: async () => {
    const response = await apiClient.get('/api/bookings/my-bookings')
    return response.data
  },

  getBookingById: async (id: string) => {
    const response = await apiClient.get(`/api/bookings/${id}`)
    return response.data
  },

  cancelBooking: async (id: string) => {
    const response = await apiClient.delete(`/api/bookings/${id}`)
    return response.data
  },

  updateBooking: async (id: string, data: any) => {
    const response = await apiClient.put(`/api/bookings/${id}`, data)
    return response.data
  },
}
