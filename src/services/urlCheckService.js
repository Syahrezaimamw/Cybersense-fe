import { api } from './api'

export async function createUrlCheck(url) {
  const response = await api.post('/url-checks', { url })
  return response.data.data
}

export async function getUrlCheckHistory() {
  const response = await api.get('/url-checks')
  return response.data.data
}

export async function getUrlCheckDetail(id) {
  const response = await api.get(`/url-checks/${encodeURIComponent(id)}`)
  return response.data.data
}
