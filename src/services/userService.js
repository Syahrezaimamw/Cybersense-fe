import { api } from './api'

export async function getProfile() {
  const response = await api.get('/users/me')
  return response.data.data
}

export async function updateProfile(name) {
  const response = await api.patch('/users/me', { name })
  return response.data.data
}
