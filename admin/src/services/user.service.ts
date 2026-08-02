import apiClient from './api'

export const userService = {
  getAllUsers: async () => {
    const response = await apiClient.get('/api/users')
    return response.data
  },

  getUserById: async (id: string) => {
    const response = await apiClient.get(`/api/users/${id}`)
    return response.data
  },

  updateUser: async (id: string, data: any) => {
    const response = await apiClient.put(`/api/users/${id}`, data)
    return response.data
  },

  deleteUser: async (id: string) => {
    const response = await apiClient.delete(`/api/users/${id}`)
    return response.data
  },
}
