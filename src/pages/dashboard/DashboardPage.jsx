import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Link as LinkIcon, Search, ArrowRight, History } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { analyze, riskLevel } from '../../features/assessment/assessmentService'
import { getAssessmentHistory, getAssessmentDetail } from '../../features/assessment/assessmentApiService'
import { createUrlCheck, getUrlCheckHistory } from '../../services/urlCheckService'

export default function DashboardPage() {
  const { user } = useAuth()
  const [assessments, setAssessments] = useState([])
  const [dataError, setDataError] = useState('')
  const latest = assessments[0]
  const analysis = latest ? analyze(latest) : null
  const [linkResult, setLinkResult] = useState(null)
  const [isChecking, setIsChecking] = useState(false)
  useEffect(() => {
    let active = true
    Promise.all([getAssessmentHistory(), getUrlCheckHistory()])
      .then(async ([history, urlHistory]) => {
        const details = await Promise.all(history.map((item) => getAssessmentDetail(item.id)))
        if (active) {
          setAssessments(details.map((detail) => ({
            ...detail,
            ts: new Date(detail.completed_at || detail.created_at).getTime()
          })))
          setLinkResult(urlHistory[0] || null)
        }
      })
      .catch((error) => {
        if (active) setDataError(error.message)
      })
    return () => { active = false }
  }, [])
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const check = async (event) => {
    event.preventDefault()
    setError('')
    if (!url.trim()) {
      setError('Please paste a link first.')
      return
    }
    setIsChecking(true)
    try {
      const saved = await createUrlCheck(url.trim())
      setLinkResult(saved)
      if (saved.status === 'FAILED') {
        setError(saved.results?.[0]?.error_message || 'PhishTank could not complete this check.')
      }
      setUrl('')
    } catch (apiError) {
      setError(apiError.message)
    } finally {
      setIsChecking(false)
    }
  }
  const color = (score) => riskLevel(score) === 'ok' ? '#2F8F5B' : riskLevel(score) === 'mid' ? '#D9922B' : '#C94A4A'
  const date = (timestamp) => new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(timestamp)
  return (
    <div className="py-8 pb-16">
      <header className="mb-8"><h1 className="text-2xl font-bold text-primary">Hello, {user?.name?.split(/\s+/)[0] || 'there'}</h1><p className="text-secondary mt-1">Here is a summary of your digital security habits.</p></header>
      <section className="grid lg:grid-cols-2 gap-6 mb-10">
      
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4"><LinkIcon className="text-primary"/><h2 className="font-semibold text-primary">Phishing Link Checker</h2></div>
          <form onSubmit={check} className="flex gap-2"><div className="relative flex-1"><Search size={17} className="absolute left-3 top-3 text-secondary"/><input value={url} onChange={(e) => setUrl(e.target.value)} maxLength={2048} aria-label="URL to check" placeholder="Paste a link to check" className="w-full h-11 pl-9 pr-3 rounded-lg bg-surface-container-low"/></div><button disabled={isChecking} className="px-4 rounded-lg bg-primary text-white disabled:cursor-not-allowed disabled:opacity-60">{isChecking ? 'Checking...' : 'Check'}</button></form>
          {error && <p className="text-sm text-error mt-2">{error}</p>}
          {linkResult && <div className="mt-4 p-4 rounded-lg bg-surface-low"><div className="font-semibold text-primary">PhishTank result: {linkResult.risk_level || linkResult.status}</div><div className="text-sm text-secondary break-all mt-1">{linkResult.normalized_url || linkResult.url}</div>{linkResult.id && <Link to={`/url-check/${linkResult.id}`} className="mt-3 inline-flex text-sm font-semibold text-primary-container hover:underline">View detailed result <ArrowRight size={14} className="ml-1"/></Link>}</div>}
        </div>
      </section>
      {analysis && <section className="mb-10"><h2 className="font-semibold text-primary mb-4">Priority Areas</h2><div className="grid md:grid-cols-3 gap-5">{analysis.weak.slice(0,3).map((category) => <article key={category.key} className="bg-white p-5 rounded-xl shadow-sm"><h3 className="font-semibold text-primary">{category.name}</h3><div className="text-sm text-secondary mt-2">{category.pct}% score</div><div className="h-2 mt-3 rounded-full bg-surface-container"><div className="h-full rounded-full" style={{width:`${category.pct}%`, background:color(category.pct)}}/></div><Link to={`/assessment/result#cat-${category.key}`} className="mt-4 inline-flex items-center gap-1 text-primary text-sm font-semibold">View Recommendations <ArrowRight size={14}/></Link></article>)}</div></section>}
      {dataError && <p role="alert" className="mb-5 text-sm text-error">{dataError}</p>}
      <section className="bg-white rounded-xl p-6 shadow-sm"><div className="flex justify-between mb-5"><h2 className="font-semibold text-primary flex gap-2"><History size={19}/>Recent Activity</h2><Link to="/history" className="text-primary text-sm">View all</Link></div>{assessments.length ? <div className="divide-y">{assessments.slice(0,5).map((record) => { const value=analyze(record); return <Link key={record.id} to={`/history/${record.id}`} className="py-4 flex justify-between items-center"><span className="text-primary">{record.id}</span><span className="text-secondary text-sm">{date(record.ts)}</span><span className="text-sm font-semibold" style={{color:color(value.score)}}>{value.score}%</span></Link> })}</div> : <p className="text-secondary text-sm">No activity yet.</p>}</section>
    </div>
  )
}
