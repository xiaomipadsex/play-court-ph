import apiClient from './api'

export const analyticsService = {
  getDashboardMetrics: async () => {
    const response = await apiClient.get('/api/analytics/dashboard')
    return response.data
  },

  getRevenueReport: async (params?: any) => {
    const response = await apiClient.get('/api/analytics/revenue', { params })
    return response.data
  },

  getBookingStats: async (params?: any) => {
    const response = await apiClient.get('/api/analytics/bookings', { params })
    return response.data
  },

  getUserStats: async (params?: any) => {
    const response = await apiClient.get('/api/analytics/users', { params })
    return response.data
  },
}
