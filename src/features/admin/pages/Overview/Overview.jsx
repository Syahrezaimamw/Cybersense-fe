import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getOverview } from '../../adminService'
import { useAuth } from '../../../../contexts/AuthContext'

const riskStyle = {
  Low: { color: '#2F8F5B', background: 'bg-[#EBF6F0]' },
  Medium: { color: '#D9922B', background: 'bg-[#FDF6EC]' },
  High: { color: '#C94A4A', background: 'bg-[#FBEAEA]' },
}

function Overview() {
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    getOverview()
      .then((result) => { if (active) setData(result) })
      .catch((requestError) => { if (active) setError(requestError.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const cards = data ? [
    { label: 'Total Registered Users', value: data.totalUsers, icon: 'group', tone: 'bg-[#e6eeff] text-[#022448]' },
    { label: 'Completed Assessments', value: data.totalAssessments, icon: 'assignment_turned_in', tone: 'bg-[#dee9fc] text-[#1e3a5f]' },
    { label: 'Average Overall Score', value: `${Number(data.averageScore).toFixed(1)}%`, icon: 'speed', tone: 'bg-[#EBF6F0] text-[#2F8F5B]' },
    { label: 'High Risk Assessments', value: data.highRiskAssessments, icon: 'gpp_maybe', tone: 'bg-[#FBEAEA] text-[#C94A4A]' },
  ] : []

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5 bg-white px-6 py-10">
      <header>
        <h1 className="text-[28px] font-semibold text-[#121c2a]">Overview</h1>
        <p className="text-sm text-[#505f7b]">Welcome back, {user?.name || 'Administrator'}. Monitor activity and platform statistics.</p>
      </header>

      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {loading ? <p className="py-12 text-center text-sm text-[#505f7b]">Loading admin overview...</p> : data && <>
        <section aria-label="Key platform statistics" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => <article key={card.label} className="rounded-xl bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-[#505f7b]"><span>{card.label}</span><span className={`material-symbols-outlined rounded-lg p-2 text-xl ${card.tone}`}>{card.icon}</span></div>
            <p className="mt-3 text-4xl font-bold text-[#121c2a]">{card.value}</p>
          </article>)}
        </section>

        <div className="grid gap-4 lg:grid-cols-2">
          <section className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Risk Distribution</h2>
            <p className="text-xs text-[#505f7b]">Completed assessments grouped by recorded risk level.</p>
            <div className="mt-6 space-y-4">
              {['Low', 'Medium', 'High'].map((level) => {
                const count = data.riskDistribution.find((item) => item.risk_level === level)?.count || 0
                const percent = data.totalAssessments ? Math.round((count / data.totalAssessments) * 1000) / 10 : 0
                const style = riskStyle[level]
                return <div key={level}>
                  <div className="mb-1 flex justify-between text-sm"><span>{level} Risk</span><span className="font-semibold">{count} <span className="text-xs font-normal text-[#505f7b]">({percent}%)</span></span></div>
                  <div className="h-3 overflow-hidden rounded-full bg-[#e6eeff]"><div className="h-full rounded-full" style={{ width: `${percent}%`, backgroundColor: style.color }} /></div>
                </div>
              })}
            </div>
            <p className="mt-5 text-xs text-[#505f7b]">Total assessments: {data.totalAssessments}</p>
          </section>

          <section className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Category Performance</h2>
            <p className="text-xs text-[#505f7b]">Average normalized response score by assessment category.</p>
            <div className="mt-5 space-y-4">
              {data.categoryPerformance.map((category) => {
                const score = Number(category.average_score)
                return <div key={category.id}>
                  <div className="mb-1 flex justify-between gap-3 text-xs"><span>{category.name}</span><span className="font-bold">{score.toFixed(1)}%</span></div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-[#e6eeff]"><div className="h-full rounded-full bg-[#2F8F5B]" style={{ width: `${Math.min(100, Math.max(0, score))}%` }} /></div>
                </div>
              })}
            </div>
          </section>
        </div>

        <section className="overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 p-5">
            <div><h2 className="font-semibold">Recent Admin Activity</h2><p className="text-xs text-[#505f7b]">Latest recorded changes made in the admin portal.</p></div>
            <Link to="/admin/audit-log" className="text-xs font-semibold text-[#022448] hover:underline">View audit log →</Link>
          </div>
          {data.recentActivity.length ? <div className="overflow-x-auto"><table className="w-full text-left text-sm">
            <thead className="bg-[#eff4ff] text-xs uppercase text-[#505f7b]"><tr><th className="px-5 py-3">Administrator</th><th className="px-4 py-3">Action</th><th className="px-4 py-3">Target</th><th className="px-5 py-3 text-right">Date &amp; Time</th></tr></thead>
            <tbody className="divide-y divide-[#e6eeff]">{data.recentActivity.map((item) => <tr key={item.id}>
              <td className="px-5 py-3 font-medium">{item.actor_name}</td><td className="px-4 py-3">{item.action}</td><td className="px-4 py-3 text-xs">{item.target_id} {item.target_name ? `· ${item.target_name}` : ''}</td><td className="px-5 py-3 text-right text-xs">{new Date(item.created_at).toLocaleString()}</td>
            </tr>)}</tbody>
          </table></div> : <p className="px-5 pb-5 text-sm text-[#505f7b]">No administrative activity recorded yet.</p>}
        </section>
      </>}
    </div>
  )
}

export default Overview
