import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { getAssessmentDetail, getAssessmentHistory, printAssessmentPdf } from '../../features/assessment/assessmentApiService'
import { analyze, riskLevel, riskMessage } from '../../features/assessment/assessmentService'

export default function AssessmentResultPage({ recordId }) {
  const [params] = useSearchParams()
  const id = recordId || params.get('id')
  const [record, setRecord] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [pdfError, setPdfError] = useState('')
  const [printing, setPrinting] = useState(false)
  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const latest = id ? null : (await getAssessmentHistory())[0]
        const data = id
          ? await getAssessmentDetail(id)
          : latest
            ? await getAssessmentDetail(latest.id)
            : null
        if (active) setRecord(data ? {
          ...data,
          ts: new Date(data.completed_at || data.created_at).getTime(),
        } : null)
      } catch (error) {
        if (active) setLoadError(error.message)
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [id])
  if (loading) return <div className="py-12 text-center text-secondary">Loading assessment...</div>
  if (loadError) return <div role="alert" className="py-12 text-center text-error">{loadError}</div>
  if (!record) return <div className="py-12 text-center"><h1 className="text-2xl font-bold text-primary">No assessment found</h1><Link className="inline-block mt-5 px-5 py-2.5 rounded-lg bg-primary text-white" to="/assessment?new=1">Start Assessment</Link></div>
  const analysis = analyze(record)
  const emailStatus = params.get('email')
  const date = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }).format(record.ts)
  const color = (score) => riskLevel(score) === 'ok' ? '#2F8F5B' : riskLevel(score) === 'mid' ? '#D9922B' : '#C94A4A'
  const printPdf = async () => {
    setPrinting(true)
    setPdfError('')
    try {
      await printAssessmentPdf(record.id)
    } catch (error) {
      setPdfError(error.message)
    } finally {
      setPrinting(false)
    }
  }
  return (
    <div className="py-8 pb-16">
      <header className="mb-8"><h1 className="text-2xl font-bold text-primary">Assessment Complete</h1><p className="text-secondary mt-1">{date} · Evaluation ID #{record.id}</p></header>
      {emailStatus === 'sent' && <p role="status" className="mb-6 rounded-lg bg-green-50 p-4 text-sm text-green-800">The assessment report PDF was sent to your account email.</p>}
      {emailStatus === 'failed' && <p role="alert" className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-800">Your assessment was saved, but the report email could not be sent. Please check the email service configuration or contact support.</p>}
      {pdfError && <p role="alert" className="mb-6 text-sm text-error">{pdfError}</p>}
      <section className="grid lg:grid-cols-12 gap-6 mb-10">
        <div className="lg:col-span-5 bg-white rounded-xl p-6 shadow-sm"><div className="text-xs font-bold text-secondary">OVERALL SCORE</div><div className="w-52 h-52 mx-auto my-6 rounded-full border-[12px] flex flex-col items-center justify-center" style={{borderColor:color(analysis.score)}}><strong className="text-4xl text-primary">{analysis.score}%</strong><span className="text-xs text-secondary">Score</span></div><p className="text-center text-secondary">{riskMessage(analysis.score)}</p></div>
        <div className="lg:col-span-7 bg-white rounded-xl p-6 shadow-sm"><h2 className="font-semibold text-primary mb-5">Category Scores</h2><div className="space-y-4">{analysis.weak.map((category) => <div key={category.key}><div className="flex justify-between text-sm mb-2"><span>{category.name}</span><strong style={{color:color(category.pct)}}>{category.pct}%</strong></div><div className="h-2 bg-surface-container rounded-full"><div className="h-full rounded-full" style={{width:`${category.pct}%`,background:color(category.pct)}}/></div></div>)}</div></div>
      </section>
      <section className="space-y-5"><h2 className="text-xl font-bold text-primary">Security Recommendations</h2>{analysis.weak.map((category) => <article id={`cat-${category.key}`} key={category.key} className="bg-white rounded-xl p-6 shadow-sm scroll-mt-24"><div className="flex items-center justify-between mb-4"><h3 className="font-semibold text-primary">{category.name}</h3><span className="text-sm" style={{color:color(category.pct)}}>{category.pct}%</span></div>{category.flagged.length > 0 ? <div className="space-y-3"><h4 className="font-semibold text-primary">Recommendations from your answers ({category.flagged.length})</h4>{category.flagged.map((item) => <div key={item.q.t} className="p-4 rounded-lg bg-surface-low"><p className="text-sm italic text-secondary">{item.q.t}</p>{item.q.rec && <p className="mt-2 text-primary">{item.q.rec}</p>}</div>)}</div> : <p className="text-on-surface-variant">No high-priority recommendations for this category.</p>}</article>)}</section>
      <div className="mt-8 flex justify-end gap-3"><button type="button" disabled={printing} onClick={printPdf} className="px-5 py-2.5 rounded-lg bg-surface-container text-primary disabled:opacity-50">{printing ? 'Preparing PDF...' : 'Print PDF'}</button><Link to="/history" className="px-5 py-2.5 rounded-lg bg-surface-container text-primary">View History</Link><Link to="/dashboard" className="px-6 py-2.5 rounded-lg bg-primary text-white">Done</Link></div>
    </div>
  )
}
