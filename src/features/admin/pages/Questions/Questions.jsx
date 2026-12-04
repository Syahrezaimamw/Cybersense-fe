import { useEffect, useMemo, useState } from 'react'
import {
  archiveQuestion,
  createQuestion,
  deleteQuestion,
  getQuestions,
  restoreQuestion,
  updateQuestion,
} from '../../adminService'

const blankForm = { questionCode: '', questionText: '', categoryId: '', isReverse: false, weight: 1 }
const dateLabel = (value) => value ? new Date(value).toLocaleDateString() : '—'

function Questions() {
  const [questions, setQuestions] = useState([])
  const [categories, setCategories] = useState([])
  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(blankForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const loadQuestions = async () => {
    const result = await getQuestions()
    setQuestions(result.questions)
    setCategories(result.categories)
  }

  useEffect(() => {
    let active = true
    getQuestions()
      .then((result) => {
        if (active) {
          setQuestions(result.questions)
          setCategories(result.categories)
        }
      })
      .catch((requestError) => { if (active) setError(requestError.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const filteredQuestions = useMemo(() => {
    const search = query.trim().toLowerCase()
    return questions.filter((question) => {
      const matchesSearch = !search || question.question_code.toLowerCase().includes(search) || question.question_text.toLowerCase().includes(search)
      return matchesSearch && (categoryFilter === 'all' || String(question.category_id) === categoryFilter)
    })
  }, [questions, query, categoryFilter])

  const openAdd = () => {
    setForm({ ...blankForm, categoryId: categories[0]?.id || '' })
    setModal({ type: 'add' })
    setError('')
  }

  const openEdit = (question) => {
    setForm({
      questionCode: question.question_code,
      questionText: question.question_text,
      categoryId: question.category_id,
      isReverse: question.is_reverse,
      weight: question.weight,
    })
    setModal({ type: 'edit', question })
    setError('')
  }

  const saveQuestion = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    const input = {
      questionText: form.questionText.trim(),
      categoryId: Number(form.categoryId),
      isReverse: form.isReverse,
      weight: Number(form.weight),
    }
    if (form.questionCode.trim()) input.questionCode = form.questionCode.trim()
    try {
      if (modal.type === 'add') await createQuestion(input)
      else await updateQuestion(modal.question.id, input)
      await loadQuestions()
      setModal(null)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  const removeQuestion = async (question) => {
    if (!window.confirm(`Permanently delete ${question.question_code}? This only works when it has never been used in an assessment or recommendation.`)) return
    setError('')
    try {
      await deleteQuestion(question.id)
      await loadQuestions()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const toggleQuestion = async (question) => {
    if (question.is_active && !window.confirm(`Archive ${question.question_code}? Archived questions will not appear in new assessments.`)) return
    setError('')
    try {
      if (question.is_active) await archiveQuestion(question.id)
      else await restoreQuestion(question.id)
      await loadQuestions()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5 bg-white px-6 py-10">
      <header><h1 className="text-[28px] font-semibold text-[#121c2a]">Questions Management</h1><p className="text-sm text-[#43474e]">Manage database-backed assessment questions, categories, and scoring direction.</p></header>
      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <section className="grid gap-4 sm:grid-cols-2">
        <article className="rounded-xl bg-white p-5 shadow-sm"><p className="text-xs text-[#505f7b]">Total Questions</p><p className="mt-1 text-3xl font-bold">{questions.length}</p></article>
        <article className="rounded-xl bg-white p-5 shadow-sm"><p className="text-xs text-[#505f7b]">Assessment Categories</p><p className="mt-1 text-3xl font-bold">{categories.length}</p></article>
      </section>

      <section className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row">
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search questions..." aria-label="Search questions" className="h-10 min-w-0 flex-1 rounded-lg border border-slate-200 px-3 text-sm" />
          <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} aria-label="Filter by category" className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm">
            <option value="all">All Categories</option>{categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
          <button type="button" onClick={openAdd} disabled={!categories.length} className="h-10 rounded-lg bg-[#0d1f38] px-4 text-sm font-semibold text-white hover:bg-[#1a3254] disabled:opacity-50">+ Add Question</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#eff4ff] text-xs uppercase text-[#43474e]"><tr><th className="px-4 py-3">ID</th><th className="px-4 py-3">Question Text</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Scoring</th><th className="px-4 py-3">Usage</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Updated</th><th className="px-4 py-3 text-right">Actions</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? <tr><td colSpan="8" className="p-8 text-center text-[#505f7b]">Loading questions...</td></tr>
                : filteredQuestions.length ? filteredQuestions.map((question) => <tr key={question.id} className="hover:bg-slate-50">
                  <td className="whitespace-nowrap px-4 py-3 font-semibold">{question.question_code}</td><td className="min-w-[320px] px-4 py-3">{question.question_text}</td><td className="px-4 py-3">{question.category_name}</td><td className="whitespace-nowrap px-4 py-3">{question.is_reverse ? 'Reverse' : 'Direct'} · w{Number(question.weight).toFixed(2)}</td><td className="whitespace-nowrap px-4 py-3">{question.answer_count || 0} answers · {question.assessment_count || 0} assessments</td><td className="whitespace-nowrap px-4 py-3"><span className={`rounded-full px-2 py-1 text-xs font-semibold ${question.is_active ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-700'}`}>{question.is_active ? 'Active' : 'Archived'}</span></td><td className="whitespace-nowrap px-4 py-3 text-xs">{dateLabel(question.updated_at)}</td><td className="whitespace-nowrap px-4 py-3 text-right"><button type="button" onClick={() => openEdit(question)} className="px-2 text-[#022448] hover:underline">Edit</button><button type="button" onClick={() => toggleQuestion(question)} className="px-2 text-amber-700 hover:underline">{question.is_active ? 'Archive' : 'Restore'}</button><button type="button" onClick={() => removeQuestion(question)} className="px-2 text-red-600 hover:underline">Delete</button></td>
                </tr>) : <tr><td colSpan="6" className="p-8 text-center text-[#505f7b]">No questions match these filters.</td></tr>}
            </tbody>
          </table>
        </div>
        <p className="border-t border-slate-100 px-4 py-3 text-xs text-[#505f7b]">Showing {filteredQuestions.length} of {questions.length} questions</p>
      </section>

      <aside className="rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-xs leading-relaxed text-slate-600"><strong className="text-slate-900">Assessment integrity:</strong> Question codes, scoring weights, and assessment history are preserved. A question referenced by completed assessments or recommendations cannot be deleted.</aside>

      {modal && <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/50 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setModal(null) }}>
        <form onSubmit={saveQuestion} className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-2xl">
          <div className="flex items-start justify-between"><div><h2 className="text-lg font-semibold">{modal.type === 'add' ? 'Add Question' : `Edit ${modal.question.question_code}`}</h2><p className="text-sm text-[#505f7b]">Edits are saved to the assessment question database.</p></div><button type="button" onClick={() => setModal(null)} className="px-2 text-[#505f7b]">Close</button></div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium">Question code<input value={form.questionCode} onChange={(event) => setForm((value) => ({ ...value, questionCode: event.target.value }))} maxLength="100" pattern="[A-Za-z0-9_-]+" placeholder={modal.type === 'add' ? 'Generated automatically if blank' : ''} className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3" /></label>
            <label className="text-sm font-medium">Weight<input type="number" value={form.weight} onChange={(event) => setForm((value) => ({ ...value, weight: event.target.value }))} min="0.0001" max="100" step="0.0001" required className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3" /></label>
          </div>
          <label className="mt-4 block text-sm font-medium">Question text<textarea value={form.questionText} onChange={(event) => setForm((value) => ({ ...value, questionText: event.target.value }))} rows="4" maxLength="2000" required className="mt-1 w-full rounded-lg border border-slate-300 p-3 text-sm" /></label>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium">Category<select value={form.categoryId} onChange={(event) => setForm((value) => ({ ...value, categoryId: event.target.value }))} required className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3">{categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
            <label className="text-sm font-medium">Scoring direction<select value={form.isReverse ? 'reverse' : 'direct'} onChange={(event) => setForm((value) => ({ ...value, isReverse: event.target.value === 'reverse' }))} className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3"><option value="direct">Direct Scoring</option><option value="reverse">Reverse Scoring</option></select></label>
          </div>
          {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
          <div className="mt-6 flex justify-end gap-2"><button type="button" onClick={() => setModal(null)} disabled={saving} className="rounded-lg border border-slate-300 px-4 py-2 text-sm">Cancel</button><button type="submit" disabled={saving} className="rounded-lg bg-[#0d1f38] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">{saving ? 'Saving...' : 'Save Question'}</button></div>
        </form>
      </div>}
    </div>
  )
}

export default Questions
