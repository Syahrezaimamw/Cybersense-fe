import { api } from '../../services/api'

async function get(path) {
  const response = await api.get(`/admin${path}`)
  return response.data.data
}

async function send(method, path, body) {
  const response = await api[method](`/admin${path}`, body)
  return response.data.data
}

export const getOverview = () => get('/overview')
export const getUsers = () => get('/users')
export const getUserAssessments = (id) => get(`/users/${id}/assessments`)
export const getQuestions = () => get('/questions')
export const createQuestion = (data) => send('post', '/questions', data)
export const updateQuestion = (id, data) => send('patch', `/questions/${id}`, data)
export const deleteQuestion = async (id) => {
  const response = await api.delete(`/admin/questions/${id}`)
  return response.data.data
}
export const archiveQuestion = (id) => send('post', `/questions/${id}/archive`)
export const restoreQuestion = (id) => send('post', `/questions/${id}/restore`)
export const getRecommendations = () => get('/recommendations')
export const createRecommendation = (data) => send('post', '/recommendations', data)
export const updateRecommendation = (id, data) => send('patch', `/recommendations/${id}`, data)
export const deleteRecommendation = async (id) => {
  const response = await api.delete(`/admin/recommendations/${id}`)
  return response.data.data
}
export const archiveRecommendation = (id) => send('post', `/recommendations/${id}/archive`)
export const restoreRecommendation = (id) => send('post', `/recommendations/${id}/restore`)
export const getAuditLogs = () => get('/audit-logs')
