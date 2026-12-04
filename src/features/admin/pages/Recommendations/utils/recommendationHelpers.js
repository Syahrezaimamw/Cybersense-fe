export const PAGE_SIZE = 8

export function formatRecommendationId(number) {
  return `R${String(number).padStart(2, '0')}`
}

export function formatToday() {
  return new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function filterRecommendations(recommendations, query, category) {
  const normalizedQuery = query.trim().toLowerCase()

  return recommendations.filter((recommendation) => {
    const matchesQuery = [
      recommendation.title,
      recommendation.id,
      recommendation.questionId,
      recommendation.category,
    ].some((value) => value.toLowerCase().includes(normalizedQuery))
    const matchesCategory =
      category === 'ALL' || recommendation.category === category

    return matchesQuery && matchesCategory
  })
}
