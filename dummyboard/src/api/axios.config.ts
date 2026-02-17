import axios from 'axios'
import { API_BASE_URL } from '../utils/constants'
import { useAuthStore } from '../store/authStore'

export const publicApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const privateApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

privateApi.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token

  if (token) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

privateApi.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error)) throw error

    if (error.response?.status === 401) {
      // Auto logout on unauthorized responses
      useAuthStore.getState().logout()
    }

    throw error
  },
)


