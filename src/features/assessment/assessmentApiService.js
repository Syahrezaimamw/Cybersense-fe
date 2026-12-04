import { api } from '../../services/api'

export async function getAssessmentQuestions() {
  const response = await api.get('/assessments/questions')
  return response.data.data
}

export async function createAssessment(answers, questions, attemptId) {
  if (answers.length !== questions.length) {
    throw new Error('Assessment answers do not match the database questions.')
  }
  const payload = answers.map((rawScore, index) => ({
    questionId: questions[index].id,
    rawScore
  }))
  const response = await api.post('/assessments', { attemptId, answers: payload })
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

export async function printAssessmentPdf(id) {
  const printWindow = window.open('', '_blank')
  if (printWindow) printWindow.opener = null

  try {
    const response = await api.get(`/assessments/${encodeURIComponent(id)}/pdf`, {
      responseType: 'blob'
    })
    const pdfUrl = URL.createObjectURL(response.data)
    if (printWindow) {
      printWindow.location.href = pdfUrl
      window.setTimeout(() => URL.revokeObjectURL(pdfUrl), 60_000)
      return
    }

    const link = document.createElement('a')
    link.href = pdfUrl
    link.download = `assessment-${id}.pdf`
    document.body.append(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(pdfUrl)
  } catch (error) {
    if (printWindow && !printWindow.closed) printWindow.close()
    throw error
  }
}
