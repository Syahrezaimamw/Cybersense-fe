import { api } from '../../services/api'

export function passwordValid(password) {
  return password.length >= 8 && /[A-Za-z]/.test(password) && /\d/.test(password)
}

export function getAccessToken() {
  return localStorage.getItem('cs_access_token')
}

export async function getCurrentUser() {
  if (!getAccessToken()) return null
  try {
    const response = await api.get('/users/me')
    return response.data.data
  } catch {
    logout()
    return null
  }
}

export async function login(email, password) {
  const response = await api.post('/auth/login', {
    email: email.trim().toLowerCase(),
    password
  })
  storeSession(response.data.data)
  return response.data.data.user
}

export async function signup({ name, email, pw }) {
  const response = await api.post('/auth/register', {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password: pw
  })
  storeSession(response.data.data)
  return response.data.data.user
}

export function storeSession({ accessToken, refreshToken }) {
  localStorage.setItem('cs_access_token', accessToken)
  localStorage.setItem('cs_refresh_token', refreshToken)
}

export function logout() {
  localStorage.removeItem('cs_access_token')
  localStorage.removeItem('cs_refresh_token')
}
