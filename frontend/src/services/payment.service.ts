import apiClient from './api'

export const paymentService = {
  initiatePayment: async (bookingId: string, paymentData: any) => {
    const response = await apiClient.post(
      `/api/payments/${bookingId}/initiate`,
      paymentData
    )
    return response.data
  },

  verifyPayment: async (paymentId: string) => {
    const response = await apiClient.post(`/api/payments/${paymentId}/verify`)
    return response.data
  },

  getPaymentHistory: async () => {
    const response = await apiClient.get('/api/payments/history')
    return response.data
  },

  uploadReceipt: async (paymentId: string, file: File) => {
    const formData = new FormData()
    formData.append('receipt', file)
    const response = await apiClient.post(
      `/api/payments/${paymentId}/upload-receipt`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )
    return response.data
  },
}
