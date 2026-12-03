import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { LIKERT } from '../../constants/assessment'
import { createAssessment, getAssessmentQuestions } from '../../features/assessment/assessmentApiService'

export default function AssessmentPage() {
  const navigate = useNavigate()
  const [questions, setQuestions] = useState([])
  const [loadingQuestions, setLoadingQuestions] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [draft, setDraft] = useState({ i: 0, a: [] })
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    let active = true
    getAssessmentQuestions()
      .then((data) => {
        if (!data.length) throw new Error('No assessment questions are available.')
        if (active) {
          setQuestions(data)
          setDraft({ i: 0, a: data.map(() => null) })
        }
      })
      .catch((error) => {
        if (active) setLoadError(error.message)
      })
      .finally(() => {
        if (active) setLoadingQuestions(false)
      })
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (!questions.length) return undefined
    const handler = (event) => {
      if (/INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return
      if (/^[1-5]$/.test(event.key)) {
        setDraft((current) => ({
          ...current,
          a: current.a.map((item, index) => index === current.i ? Number(event.key) : item)
        }))
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [questions.length])

  const choose = (value) => setDraft((current) => ({ ...current, a: current.a.map((item, index) => index === current.i ? value : item) }))
  if (loadingQuestions) return <div className="py-12 text-center text-secondary">Loading assessment questions...</div>
  if (loadError) return <p role="alert" className="py-12 text-center text-error">{loadError}</p>

  const question = questions[draft.i]
  const categories = [...new Map(questions.map((item) => [item.category_id, item.category_name])).entries()]
  const categoryIndex = categories.findIndex(([id]) => id === question.category_id)
  const progress = Math.round((draft.i + 1) / questions.length * 100)
  const next = async () => {
    if (!draft.a[draft.i]) return
    if (draft.i < questions.length - 1) setDraft({ ...draft, i: draft.i + 1 })
    else {
      setSubmitting(true)
      setSubmitError('')
      try {
        const result = await createAssessment(draft.a, questions)
        const emailStatus = result.emailSent ? 'sent' : 'failed'
        navigate(`/assessment/result?id=${encodeURIComponent(result.id)}&email=${emailStatus}`)
      } catch (error) {
        setSubmitError(error.message)
      } finally {
        setSubmitting(false)
      }
    }
  }
  const back = () => {
    if (draft.i === 0) navigate('/dashboard')
    else setDraft({ ...draft, i: draft.i - 1 })
  }
  return (
    <div className="max-w-3xl mx-auto py-8 space-y-6 pb-16">
      <div className="bg-white p-6 rounded-2xl border border-surface-container shadow-sm space-y-4">
        <div className="flex flex-wrap justify-between gap-3"><div className="text-sm font-semibold text-primary">{question.category_name} · Category {categoryIndex + 1} of {categories.length}</div><div className="text-sm font-semibold text-primary">Question {draft.i + 1} <span className="text-secondary">of {questions.length}</span></div></div>
        <div className="h-2.5 bg-surface-container rounded-full overflow-hidden"><div className="h-full bg-primary rounded-full transition-all" style={{ width: `${progress}%` }}/></div>
        <span className="text-xs text-secondary">{progress}% complete</span>
      </div>
      <div className="bg-white rounded-2xl border border-surface-container shadow-sm p-6 sm:p-10">
        <h1 className="text-xl sm:text-2xl font-bold text-on-surface leading-relaxed">{question.question_text}</h1>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 mt-8">
          {LIKERT.map((label, index) => {
            const value = index + 1
            const selected = draft.a[draft.i] === value
            return <button key={label} type="button" aria-pressed={selected} onClick={() => choose(value)} className={`min-h-32 p-4 rounded-xl flex flex-col items-center justify-between border transition ${selected ? 'bg-secondary-container border-primary text-primary' : 'bg-surface-low border-transparent hover:border-outline-variant text-on-surface'}`}><span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${selected ? 'bg-primary text-white' : 'bg-surface-container text-secondary'}`}>{selected ? <Check size={16}/> : value}</span><span className="text-sm font-medium mt-3">{label}</span></button>
          })}
        </div>
      </div>
      <div className="flex justify-between gap-4"><button onClick={back} className="px-5 py-2.5 rounded-lg bg-surface-container text-primary flex items-center gap-2"><ArrowLeft size={17}/>{draft.i === 0 ? 'Home' : 'Back'}</button><button disabled={!draft.a[draft.i] || submitting} onClick={next} className="px-6 py-2.5 rounded-lg bg-primary text-white flex items-center gap-2 disabled:opacity-40">{submitting ? 'Submitting...' : draft.i === questions.length - 1 ? 'See Results' : 'Next'}{!submitting && (draft.i === questions.length - 1 ? <Check size={17}/> : <ArrowRight size={17}/>)}</button></div>
      {submitError && <p role="alert" className="text-sm text-error text-center">{submitError}</p>}
      <p className="text-center text-xs text-secondary">Your answers stay on this page until you submit. Tip: press keys 1–5 to answer.</p>
    </div>
  )
}
