import { useEffect, useMemo, useState } from 'react'
import {
  archiveRecommendation,
  createRecommendation,
  deleteRecommendation,
  getQuestions,
  getRecommendations,
  restoreRecommendation,
  updateRecommendation,
} from '../../adminService'

const blankForm = { questionId: '', recommendationText: '', priority: 1 }
const dateLabel = (value) => value ? new Date(value).toLocaleDateString() : '—'
const recommendationCode = (id) => `R${String(id).padStart(2, '0')}`

function Recommendations() {
  const [recommendations, setRecommendations] = useState([])
  const [questions, setQuestions] = useState([])
  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(blankForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const loadData = async () => {
    const [recommendationRows, questionData] = await Promise.all([getRecommendations(), getQuestions()])
    setRecommendations(recommendationRows)
    setQuestions(questionData.questions)
  }

  useEffect(() => {
    let active = true
    Promise.all([getRecommendations(), getQuestions()])
      .then(([recommendationRows, questionData]) => {
        if (active) {
          setRecommendations(recommendationRows)
          setQuestions(questionData.questions)
        }
      })
      .catch((requestError) => { if (active) setError(requestError.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const filteredRecommendations = useMemo(() => {
    const search = query.trim().toLowerCase()
    return recommendations.filter((item) => {
      const matchesSearch = !search || item.question_code.toLowerCase().includes(search) || item.recommendation_text.toLowerCase().includes(search)
      return matchesSearch && (categoryFilter === 'all' || item.category_name === categoryFilter)
    })
  }, [recommendations, query, categoryFilter])

  const availableQuestions = (currentId) => questions.filter((question) =>
    Number(question.id) === Number(currentId) ||
    !recommendations.some((item) => Number(item.question_id) === Number(question.id)),
  )

  const openAdd = () => {
    const available = availableQuestions(null)
    if (!available.length) {
      setError('Every assessment question already has a recommendation.')
      return
    }
    setError('')
    setForm({ ...blankForm, questionId: available[0].id })
    setModal({ type: 'add' })
  }

  const openEdit = (item) => {
    setError('')
    setForm({ questionId: item.question_id, recommendationText: item.recommendation_text, priority: item.priority })
    setModal({ type: 'edit', item })
  }

  const saveRecommendation = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      const payload = {
        questionId: Number(form.questionId),
        recommendationText: form.recommendationText.trim(),
        priority: Number(form.priority),
      }
      if (modal.type === 'add') await createRecommendation(payload)
      else await updateRecommendation(modal.item.id, payload)
      await loadData()
      setModal(null)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  // const removeRecommendation = async (item) => {
  //   if (!window.confirm(`Delete recommendation for ${item.question_code}?`)) return
  //   setError('')
  //   try {
  //     await deleteRecommendation(item.id)
  //     await loadData()
  //   } catch (requestError) {
  //     setError(requestError.message)
  //   }

  //   const toggleRecommendation = async (item) => {
  //     if (item.is_active && !window.confirm(`Archive recommendation ${recommendationCode(item.id)}?`)) return
  //     setError('')
  //     try {
  //       if (item.is_active) await archiveRecommendation(item.id)
  //       else await restoreRecommendation(item.id)
  //       await loadData()
  //     } catch (requestError) {
  //       setError(requestError.message)
  //     }
  //   }
  // }

  const removeRecommendation = async (item) => {
  if (!window.confirm(`Delete recommendation for ${item.question_code}?`)) return
  setError('')
  try {
    await deleteRecommendation(item.id)
    await loadData()
  } catch (requestError) {
    setError(requestError.message)
  }
}

const toggleRecommendation = async (item) => {
  if (item.is_active && !window.confirm(`Archive recommendation ${recommendationCode(item.id)}?`)) return
  setError('')
  try {
    if (item.is_active) await archiveRecommendation(item.id)
    else await restoreRecommendation(item.id)
    await loadData()
  } catch (requestError) {
    setError(requestError.message)
  }
}

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5 bg-white px-6 py-10">
      <header><h1 className="text-[28px] font-semibold text-[#121c2a]">Recommendations Management</h1><p className="text-sm text-[#43474e]">Manage advice linked to assessment questions in the recommendations database.</p></header>
      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <article className="rounded-xl bg-white p-5 shadow-sm"><p className="text-xs text-[#505f7b]">Total Recommendations</p><p className="mt-1 text-3xl font-bold">{recommendations.length}</p></article>

      <section className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row">
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search recommendations or question code..." aria-label="Search recommendations" className="h-10 min-w-0 flex-1 rounded-lg border border-slate-200 px-3 text-sm" />
          <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} aria-label="Filter recommendation category" className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm">
            <option value="all">All Categories</option>{[...new Set(recommendations.map((item) => item.category_name))].map((name) => <option key={name}>{name}</option>)}
          </select>
          <button type="button" onClick={openAdd} className="h-10 rounded-lg bg-[#0d1f38] px-4 text-sm font-semibold text-white hover:bg-[#1a3254]">+ Add Recommendation</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#eff4ff] text-xs uppercase text-[#43474e]"><tr><th className="px-4 py-3">ID</th><th className="px-4 py-3">Recommendation</th><th className="px-4 py-3">Question</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Priority</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Updated</th><th className="px-4 py-3 text-right">Actions</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? <tr><td colSpan="7" className="p-8 text-center text-[#505f7b]">Loading recommendations...</td></tr>
                : filteredRecommendations.length ? filteredRecommendations.map((item) => <tr key={item.id} className="hover:bg-slate-50">
                  <td className="whitespace-nowrap px-4 py-3 font-semibold">{recommendationCode(item.id)}</td><td className="min-w-[280px] px-4 py-3">{item.recommendation_text}</td><td className="whitespace-nowrap px-4 py-3" title={item.question_text}>{item.question_code}</td><td className="px-4 py-3">{item.category_name}</td><td className="px-4 py-3">{item.priority}</td><td className="whitespace-nowrap px-4 py-3"><span className={`rounded-full px-2 py-1 text-xs font-semibold ${item.is_active ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-700'}`}>{item.is_active ? 'Active' : 'Archived'}</span></td><td className="whitespace-nowrap px-4 py-3 text-xs">{dateLabel(item.updated_at)}</td><td className="whitespace-nowrap px-4 py-3 text-right"><button type="button" onClick={() => openEdit(item)} className="px-2 text-[#022448] hover:underline">Edit</button><button type="button" onClick={() => toggleRecommendation(item)} className="px-2 text-amber-700 hover:underline">{item.is_active ? 'Archive' : 'Restore'}</button><button type="button" onClick={() => removeRecommendation(item)} className="px-2 text-red-600 hover:underline">Delete</button></td>
                </tr>) : <tr><td colSpan="7" className="p-8 text-center text-[#505f7b]">No recommendations match these filters.</td></tr>}
            </tbody>
          </table>
        </div>
        <p className="border-t border-slate-100 px-4 py-3 text-xs text-[#505f7b]">Showing {filteredRecommendations.length} of {recommendations.length} recommendations</p>
      </section>

      <aside className="rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-xs leading-relaxed text-slate-600"><strong className="text-slate-900">Recommendation guidelines:</strong> Each recommendation is linked to one assessment question. The existing database allows one recommendation per question.</aside>

      {modal && <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/50 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setModal(null) }}>
        <form onSubmit={saveRecommendation} className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-2xl">
          <div className="flex items-start justify-between"><div><h2 className="text-lg font-semibold">{modal.type === 'add' ? 'Add Recommendation' : `Edit ${recommendationCode(modal.item.id)}`}</h2><p className="text-sm text-[#505f7b]">Recommendation text and question link are stored in the database.</p></div><button type="button" onClick={() => setModal(null)} className="px-2 text-[#505f7b]">Close</button></div>
          <label className="mt-5 block text-sm font-medium">Assessment question<select value={form.questionId} onChange={(event) => setForm((value) => ({ ...value, questionId: event.target.value }))} required className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5">{availableQuestions(modal.type === 'edit' ? modal.item.question_id : null).map((question) => <option key={question.id} value={question.id}>{question.question_code} · {question.question_text}</option>)}</select></label>
          <label className="mt-4 block text-sm font-medium">Recommendation text<textarea value={form.recommendationText} onChange={(event) => setForm((value) => ({ ...value, recommendationText: event.target.value }))} rows="5" maxLength="10000" required className="mt-1 w-full rounded-lg border border-slate-300 p-3 text-sm" /></label>
          <label className="mt-4 block max-w-xs text-sm font-medium">Priority<input type="number" min="1" step="1" value={form.priority} onChange={(event) => setForm((value) => ({ ...value, priority: event.target.value }))} required className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3" /></label>
          {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
          <div className="mt-6 flex justify-end gap-2"><button type="button" onClick={() => setModal(null)} disabled={saving} className="rounded-lg border border-slate-300 px-4 py-2 text-sm">Cancel</button><button type="submit" disabled={saving} className="rounded-lg bg-[#0d1f38] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">{saving ? 'Saving...' : 'Save Recommendation'}</button></div>
        </form>
      </div>}
    </div>
  )
}

export default Recommendations
