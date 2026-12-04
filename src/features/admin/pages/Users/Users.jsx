import { useEffect, useMemo, useState } from 'react'
import { getUserAssessments, getUsers } from '../../adminService'

const dateLabel = (value) => value
  ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value))
  : '—'

function Users() {
  const [users, setUsers] = useState([])
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [selectedUser, setSelectedUser] = useState(null)
  const [assessments, setAssessments] = useState([])
  const [loading, setLoading] = useState(true)
  const [historyLoading, setHistoryLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    getUsers()
      .then((data) => { if (active) setUsers(data) })
      .catch((requestError) => { if (active) setError(requestError.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const filteredUsers = useMemo(() => {
    const search = query.trim().toLowerCase()
    return users.filter((user) => {
      const matchesSearch = !search || user.name.toLowerCase().includes(search) || user.email.toLowerCase().includes(search)
      const matchesStatus = filter === 'all' || (filter === 'verified' ? user.email_verified : !user.email_verified)
      return matchesSearch && matchesStatus
    })
  }, [users, query, filter])

  const showUser = async (user) => {
    setSelectedUser(user)
    setAssessments([])
    setHistoryLoading(true)
    setError('')
    try {
      setAssessments(await getUserAssessments(user.id))
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setHistoryLoading(false)
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5 bg-white px-6 py-10">
      <header>
        <h1 className="text-[28px] font-semibold text-[#121c2a]">Users Management</h1>
        <p className="text-sm text-[#43474e]">Registered user accounts and assessment activity.</p>
      </header>

      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          ['Total Users', users.length, 'group', 'bg-[#e6eeff] text-[#022448]'],
          ['Verified Accounts', users.filter((user) => user.email_verified).length, 'verified_user', 'bg-[#EBF6F0] text-[#2F8F5B]'],
          ['Unverified Accounts', users.filter((user) => !user.email_verified).length, 'mark_email_unread', 'bg-[#FDF6EC] text-[#D9922B]'],
        ].map(([label, count, icon, iconClass]) => (
          <article key={label} className="flex items-center justify-between rounded-xl bg-white p-5 shadow-sm">
            <div><p className="text-xs text-[#505f7b]">{label}</p><p className="mt-1 text-3xl font-bold">{count}</p></div>
            <span className={`material-symbols-outlined rounded-xl p-3 text-2xl ${iconClass}`}>{icon}</span>
          </article>
        ))}
      </section>

      <section className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="flex flex-col gap-3 bg-[#eff4ff]/70 p-4 sm:flex-row">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or email..."
            aria-label="Search users"
            className="h-10 min-w-0 flex-1 rounded-lg border-0 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#022448]/20"
          />
          <select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter users by verification" className="h-10 rounded-lg border-0 bg-white px-3 text-sm">
            <option value="all">All Accounts</option>
            <option value="verified">Email Verified</option>
            <option value="unverified">Email Not Verified</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#eff4ff] text-xs uppercase text-[#43474e]"><tr>
              <th className="px-4 py-3">User</th><th className="px-4 py-3">Email Status</th><th className="px-4 py-3">Registered</th><th className="px-4 py-3">Assessments</th><th className="px-4 py-3">Latest Assessment</th><th className="px-4 py-3 text-right">Details</th>
            </tr></thead>
            <tbody className="divide-y divide-[#eff4ff]">
              {loading ? <tr><td className="px-4 py-8 text-center text-[#505f7b]" colSpan="6">Loading users...</td></tr>
                : filteredUsers.length ? filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-[#eff4ff]/40">
                    <td className="px-4 py-3"><div className="font-semibold">{user.name}</div><div className="text-xs text-[#505f7b]">{user.email}</div></td>
                    <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${user.email_verified ? 'bg-[#EBF6F0] text-[#2F8F5B]' : 'bg-[#FDF6EC] text-[#9a650f]'}`}>{user.email_verified ? 'Verified' : 'Unverified'}</span></td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs">{dateLabel(user.created_at)}</td>
                    <td className="px-4 py-3">{user.assessment_count}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs">{dateLabel(user.latest_assessment_at)}</td>
                    <td className="px-4 py-3 text-right"><button type="button" onClick={() => showUser(user)} className="rounded-lg bg-[#0d1f38] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1a3254]">View history</button></td>
                  </tr>
                )) : <tr><td className="px-4 py-8 text-center text-[#505f7b]" colSpan="6">No users match these filters.</td></tr>}
            </tbody>
          </table>
        </div>
        <p className="border-t border-slate-100 px-4 py-3 text-xs text-[#505f7b]">Showing {filteredUsers.length} of {users.length} user accounts</p>
      </section>

      {selectedUser && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/50 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedUser(null) }}>
          <section role="dialog" aria-modal="true" aria-labelledby="user-history-title" className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div><h2 id="user-history-title" className="text-xl font-semibold">{selectedUser.name}</h2><p className="text-sm text-[#505f7b]">{selectedUser.email}</p></div>
              <button type="button" aria-label="Close user details" onClick={() => setSelectedUser(null)} className="rounded-lg px-3 py-1 text-[#505f7b] hover:bg-slate-100">Close</button>
            </div>
            <div className="mt-5 grid gap-3 rounded-lg bg-[#eff4ff]/70 p-4 text-sm sm:grid-cols-2">
              <p><span className="font-semibold">Email:</span> {selectedUser.email_verified ? 'Verified' : 'Not verified'}</p>
              <p><span className="font-semibold">Joined:</span> {dateLabel(selectedUser.created_at)}</p>
              <p><span className="font-semibold">Completed assessments:</span> {selectedUser.assessment_count}</p>
            </div>
            <h3 className="mt-6 font-semibold">Assessment history</h3>
            {historyLoading ? <p className="py-5 text-sm text-[#505f7b]">Loading assessment history...</p>
              : assessments.length ? <div className="mt-3 overflow-x-auto"><table className="w-full text-left text-sm">
                <thead className="bg-[#eff4ff] text-xs uppercase"><tr><th className="p-3">Completed</th><th className="p-3">Score</th><th className="p-3">Risk Level</th></tr></thead>
                <tbody className="divide-y">{assessments.map((assessment) => <tr key={assessment.id}><td className="p-3">{dateLabel(assessment.completed_at)}</td><td className="p-3">{Number(assessment.total_score).toFixed(1)}%</td><td className="p-3">{assessment.risk_level}</td></tr>)}</tbody>
              </table></div> : <p className="py-5 text-sm text-[#505f7b]">No completed assessments for this account.</p>}
          </section>
        </div>
      )}
    </div>
  )
}

export default Users
