import { api } from '../../services/api'

export async function getAssessmentQuestions() {
  const response = await api.get('/assessments/questions')
  return response.data.data
}

export async function createAssessment(answers, questions) {
  if (answers.length !== questions.length) {
    throw new Error('Assessment answers do not match the database questions.')
  }
  const payload = answers.map((rawScore, index) => ({
    questionId: questions[index].id,
    rawScore
  }))
  const response = await api.post('/assessments', { answers: payload })
  return response.data.data
}

export async function getAssessmentHistory() {
  const response = await api.get('/assessments')
  return response.data.data
}

export async function getAssessmentDetail(id) {
  const response = await api.get(`/assessments/${encodeURIComponent(id)}`)
  return response.data.data
}
