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
  const normalizedEmail = email.trim().toLowerCase()
  const response = await api.post('/auth/register', {
    name: name.trim(),
    email: normalizedEmail,
    password: pw
  })
  sessionStorage.setItem('cs_pending_email', normalizedEmail)
  sessionStorage.setItem('cs_otp_resend_after', String(Date.now() + 60_000))
  return response.data.data
}

export async function verifyEmail(email, otp) {
  const response = await api.post('/auth/verify-email', { email, otp })
  sessionStorage.removeItem('cs_pending_email')
  sessionStorage.removeItem('cs_otp_resend_after')
  return response.data.data
}

export async function resendOtp(email) {
  const response = await api.post('/auth/resend-otp', { email })
  sessionStorage.setItem('cs_otp_resend_after', String(Date.now() + 60_000))
  return response.data.data
}

export function storeSession({ accessToken, refreshToken }) {
  localStorage.setItem('cs_access_token', accessToken)
  localStorage.setItem('cs_refresh_token', refreshToken)
}

export function logout() {
  localStorage.removeItem('cs_access_token')
  localStorage.removeItem('cs_refresh_token')
}
