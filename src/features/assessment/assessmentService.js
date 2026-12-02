export function roundOne(value) { return Math.round(value * 10) / 10 }
export function analyze(record) {
  const grouped = new Map()
  for (const answer of record.answers || []) {
    if (answer.category_id == null || !answer.category_name) {
      throw new Error('Assessment answer is missing database category data.')
    }
    const key = answer.category_id
    const normalized = Number(answer.normalized_score)
    const weight = Number(answer.weight)
    if (!Number.isFinite(normalized) || !Number.isFinite(weight) || weight <= 0) {
      throw new Error('Assessment answer has invalid score data.')
    }
    const category = grouped.get(key) || {
      key: String(key),
      name: answer.category_name,
      weightedScore: 0,
      maxScore: 0,
      flagged: []
    }
    category.weightedScore += normalized * weight
    category.maxScore += 5 * weight
    if (normalized <= 2) {
      category.flagged.push({
        q: { t: answer.question_text, rec: answer.recommendation_text },
        score: normalized
      })
    }
    grouped.set(key, category)
  }
  const cats = [...grouped.values()].map((category) => ({
    ...category,
    pct: roundOne((category.weightedScore / category.maxScore) * 100),
    recommendation: category.flagged.find((item) => item.q.rec)?.q.rec || null
  }))
  const calculatedScore = cats.length
    ? roundOne(cats.reduce((sum, category) => sum + category.pct, 0) / cats.length)
    : 0
  const score = Number.isFinite(Number(record.total_score))
    ? roundOne(Number(record.total_score))
    : calculatedScore
  const risk = record.risk_level || (score >= 80 ? 'Low' : score >= 60 ? 'Medium' : 'High')
  return { score, risk, cats, weak: cats.slice().sort((a, b) => a.pct - b.pct) }
}
export function riskLevel(score) { return score >= 80 ? 'ok' : score >= 60 ? 'mid' : 'bad' }
export function riskMessage(score) {
  return score >= 80
    ? 'Your security awareness and practices are generally strong. Keep reviewing and maintaining them.'
    : score >= 60
      ? 'Some security practices need improvement. Review the category-specific guidance and take the recommended actions.'
      : 'Several security practices need attention. Start with the specific recommendations below and strengthen your everyday habits.'
}
