// import axios from 'axios'

// export const api = axios.create({
//   baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
//   timeout: 15000,
//   headers: { 'Content-Type': 'application/json' }
// })

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem('cs_access_token')
//   if (token) config.headers.Authorization = `Bearer ${token}`
//   return config
// })

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     const message =
//       error.response?.data?.message ||
//       (error.code === 'ECONNABORTED'
//         ? 'The request timed out.'
//         : 'Unable to reach the server.')
//     return Promise.reject(new Error(message))
//   }
// )


import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' }
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cs_access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

let refreshPromise = null

function refreshSession() {
  const refreshToken = localStorage.getItem('cs_refresh_token')
  if (!refreshToken) return Promise.reject(new Error('No refresh token'))
  if (!refreshPromise) {
    refreshPromise = axios
      .post(`${baseURL}/auth/refresh`, { refreshToken }, { timeout: 15000 })
      .then(({ data }) => {
        const { accessToken, refreshToken: nextRefreshToken } = data.data
        localStorage.setItem('cs_access_token', accessToken)
        localStorage.setItem('cs_refresh_token', nextRefreshToken)
        return accessToken
      })
      .finally(() => { refreshPromise = null })
  }
  return refreshPromise
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config
    const isAuthCall = original?.url?.startsWith('/auth/')

    if (error.response?.status === 401 && original && !original._retried && !isAuthCall) {
      original._retried = true
      try {
        const token = await refreshSession()
        original.headers.Authorization = `Bearer ${token}`
        return api(original)
      } catch {
        localStorage.removeItem('cs_access_token')
        localStorage.removeItem('cs_refresh_token')
        window.location.assign('/login')
        return Promise.reject(new Error('Your session has expired. Please log in again.'))
      }
    }

    const message =
      error.response?.data?.message ||
      (error.code === 'ECONNABORTED'
        ? 'The request timed out.'
        : 'Unable to reach the server.')
    return Promise.reject(new Error(message))
  }
)