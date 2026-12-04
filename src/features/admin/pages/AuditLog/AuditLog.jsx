import { useEffect, useMemo, useState } from 'react'
import { getAuditLogs } from '../../adminService'

const PAGE_SIZE = 10

function AuditLog() {
  const [records, setRecords] = useState([])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    getAuditLogs()
      .then((result) => { if (active) setRecords(result) })
      .catch((requestError) => { if (active) setError(requestError.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase()
    return records.filter((record) => {
      const text = `${record.actor_name} ${record.actor_email} ${record.action} ${record.target_id || ''} ${record.target_name || ''}`.toLowerCase()
      return (!search || text.includes(search)) && (category === 'all' || record.category === category)
    })
  }, [records, query, category])
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const updateQuery = (value) => { setQuery(value); setPage(1) }
  const updateCategory = (value) => { setCategory(value); setPage(1) }

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5 bg-white px-6 py-10">
      <header><h1 className="text-[28px] font-semibold text-[#121c2a]">Audit Log</h1><p className="text-sm text-[#43474e]">Review administrator changes recorded against platform data.</p></header>
      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <section className="grid gap-4 sm:grid-cols-3">
        <article className="rounded-xl bg-white p-5 shadow-sm"><p className="text-xs text-[#505f7b]">Recorded Events</p><p className="mt-1 text-3xl font-bold">{records.length}</p></article>
        <article className="rounded-xl bg-white p-5 shadow-sm"><p className="text-xs text-[#505f7b]">Question Changes</p><p className="mt-1 text-3xl font-bold">{records.filter((item) => item.category === 'Question Management').length}</p></article>
        <article className="rounded-xl bg-white p-5 shadow-sm"><p className="text-xs text-[#505f7b]">Recommendation Changes</p><p className="mt-1 text-3xl font-bold">{records.filter((item) => item.category === 'Recommendation Management').length}</p></article>
      </section>

      <section className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="flex flex-col gap-3 bg-[#eff4ff]/70 p-4 sm:flex-row">
          <input type="search" value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="Search administrator, activity, or target..." aria-label="Search audit log" className="h-10 min-w-0 flex-1 rounded-lg border-0 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#022448]/20" />
          <select value={category} onChange={(event) => updateCategory(event.target.value)} aria-label="Filter audit events" className="h-10 rounded-lg border-0 bg-white px-3 text-sm">
            <option value="all">All activity</option><option>Question Management</option><option>Recommendation Management</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#eff4ff] text-xs uppercase text-[#505f7b]"><tr><th className="px-5 py-3">Administrator</th><th className="px-4 py-3">Activity</th><th className="px-4 py-3">Target</th><th className="px-5 py-3 text-right">Date &amp; Time</th></tr></thead>
            <tbody className="divide-y divide-[#e6eeff]">
              {loading ? <tr><td colSpan="4" className="p-8 text-center text-[#505f7b]">Loading audit log...</td></tr>
                : pageItems.length ? pageItems.map((record) => <tr key={record.id} className="hover:bg-[#eff4ff]/50">
                  <td className="px-5 py-3"><div className="font-medium">{record.actor_name}</div><div className="text-xs text-[#505f7b]">{record.actor_email}</div></td><td className="px-4 py-3"><div>{record.action}</div><div className="text-xs text-[#505f7b]">{record.category}</div></td><td className="px-4 py-3"><span className="font-mono text-xs">{record.target_id || '—'}</span>{record.target_name && <div className="max-w-sm truncate text-xs text-[#505f7b]" title={record.target_name}>{record.target_name}</div>}</td><td className="whitespace-nowrap px-5 py-3 text-right text-xs">{new Date(record.created_at).toLocaleString()}</td>
                </tr>) : <tr><td colSpan="4" className="p-8 text-center text-[#505f7b]">No audit events match these filters.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs text-[#505f7b]">
          <span>Showing {filtered.length ? (page - 1) * PAGE_SIZE + 1 : 0}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} events</span>
          <div className="flex gap-2"><button type="button" disabled={page <= 1} onClick={() => setPage((value) => value - 1)} className="rounded border px-3 py-1 disabled:opacity-40">Previous</button><span className="py-1">{page} / {totalPages}</span><button type="button" disabled={page >= totalPages} onClick={() => setPage((value) => value + 1)} className="rounded border px-3 py-1 disabled:opacity-40">Next</button></div>
        </div>
      </section>

      <aside className="rounded-xl bg-[#eff4ff] p-4 text-xs leading-relaxed text-[#505f7b]"><strong className="text-[#121c2a]">Audit integrity:</strong> administrative data changes and their audit records are written in one database transaction. This view does not offer edit or delete operations.</aside>
    </div>
  )
}

export default AuditLog
