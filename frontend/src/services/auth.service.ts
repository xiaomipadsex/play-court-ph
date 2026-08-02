import apiClient from './api'

export const authService = {
  login: async (email: string, password: string) => {
    const response = await apiClient.post('/api/auth/login', { email, password })
    return response.data
  },

  register: async (userData: any) => {
    const response = await apiClient.post('/api/auth/register', userData)
    return response.data
  },

  logout: async () => {
    localStorage.removeItem('token')
  },

  getCurrentUser: async () => {
    const response = await apiClient.get('/api/auth/me')
    return response.data
  },
}
