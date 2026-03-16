import axios from 'axios'

const api = axios.create({
  baseURL: 'https://emergency-blood-connector-backend.onrender.com',
  headers: { 'Content-Type': 'application/json' },
})

// Attach JWT on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('bc_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// On 401 → clear session and redirect, but NOT when it's a login attempt
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      const isLoginRequest = err.config?.url?.includes('/auth/login')
      if (!isLoginRequest) {
        localStorage.removeItem('bc_token')
        localStorage.removeItem('bc_user')
        window.location.href = '/login'
      }
    }
    return Promise.reject(err)
  }
)

export default api