import apiClient from './api'

export const reviewService = {
  createReview: async (courtId: string, reviewData: any) => {
    const response = await apiClient.post(
      `/api/reviews/court/${courtId}`,
      reviewData
    )
    return response.data
  },

  getCourtReviews: async (courtId: string) => {
    const response = await apiClient.get(`/api/reviews/court/${courtId}`)
    return response.data
  },

  updateReview: async (reviewId: string, data: any) => {
    const response = await apiClient.put(`/api/reviews/${reviewId}`, data)
    return response.data
  },

  deleteReview: async (reviewId: string) => {
    const response = await apiClient.delete(`/api/reviews/${reviewId}`)
    return response.data
  },
}
