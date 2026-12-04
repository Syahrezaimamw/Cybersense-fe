export const PAGE_SIZE = 8

export function formatQuestionId(number) {
  return `Q${String(number).padStart(2, '0')}`
}

export function formatToday() {
  return new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function filterQuestions(questions, query, category) {
  const normalizedQuery = query.trim().toLowerCase()

  return questions.filter((question) => {
    const matchesQuery =
      question.en.toLowerCase().includes(normalizedQuery) ||
      question.id.toLowerCase().includes(normalizedQuery)
    const matchesCategory =
      category === 'ALL' || question.category === category

    return matchesQuery && matchesCategory
  })
}
