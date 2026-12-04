import { useMemo, useState } from 'react'
import { assessmentsData } from '../data/usersData'
import UserActionMenu from './UserActionMenu'

const tableHeaders = [
  'User',
  'Account Status',
  'Registration Date',
  'Last Login',
  'Assessments',
  'Action',
]

function UsersTable({ users, onDetails, onHistory, onStatusChange }) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [menuUser, setMenuUser] = useState(null)
  const [menuTrigger, setMenuTrigger] = useState(null)
  const filteredUsers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return users.filter((user) => {
      const matchesQuery =
        !normalizedQuery ||
        user.name.toLowerCase().includes(normalizedQuery) ||
        user.email.toLowerCase().includes(normalizedQuery)
      const matchesStatus =
        statusFilter === 'all' || user.status === statusFilter
      return matchesQuery && matchesStatus
    })
  }, [query, statusFilter, users])

  const handleAction = (action, user) => {
    setMenuUser(null)
    setMenuTrigger(null)
    action(user)
  }

  return (
    <section className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="flex flex-col items-stretch justify-between gap-4 bg-[#eff4ff]/50 p-4 sm:flex-row sm:items-center">
        <label className="relative w-full max-w-md flex-1">
          <span className="material-symbols-outlined pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[20px] text-[#74777f]">
            search
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or email..."
            aria-label="Search users by name or email"
            className="h-[42px] w-full rounded-lg bg-white pr-4 pl-10 text-sm leading-[22px] text-[#121c2a] shadow-sm outline-none transition-all placeholder:text-[#74777f] focus:ring-2 focus:ring-[#022448]/20"
          />
        </label>

        <div className="flex items-center gap-2">
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter users by account status"
              className="h-[42px] cursor-pointer appearance-none rounded-lg bg-white py-2 pr-9 pl-3 text-sm leading-5 font-medium text-[#121c2a] shadow-sm outline-none transition-all hover:bg-[#eff4ff] focus:ring-2 focus:ring-[#022448]/20"
            >
              <option value="all">All Accounts (2,845)</option>
              <option value="Active">Active Accounts</option>
              <option value="Inactive">Inactive Accounts</option>
            </select>
            <span className="material-symbols-outlined pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-[18px] text-[#74777f]">
              expand_more
            </span>
          </div>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-[#eff4ff] text-xs leading-4 font-semibold tracking-wider text-[#43474e] uppercase">
              {tableHeaders.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className={`px-4 py-3.5 font-semibold ${header === 'Action' ? 'text-right' : ''}`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eff4ff] text-sm leading-[22px]">
            {filteredUsers.map((user) => {
              const attemptsCount = (assessmentsData[user.email] ?? []).length
              return (
                <tr
                  key={user.id}
                  className="transition-colors hover:bg-[#eff4ff]/40"
                >
                  <td className="px-4 py-4">
                    <div className="flex min-w-0 items-center gap-2">
                      <div
                        className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-xs leading-4 font-semibold ${user.avatarClass}`}
                      >
                        {user.avatar}
                      </div>
                      <div className="flex min-w-0 flex-col">
                        <span className="truncate text-base leading-6 font-semibold text-[#121c2a]">
                          {user.name}
                        </span>
                        <span className="truncate text-xs leading-[18px] text-[#43474e]">
                          {user.email}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] leading-[14px] font-semibold ${
                        user.status === 'Active'
                          ? 'bg-[#EBF6F0] text-[#2F8F5B]'
                          : 'bg-[#e6eeff] text-[#43474e]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          user.status === 'Active'
                            ? 'bg-[#2F8F5B]'
                            : 'bg-[#74777f]'
                        }`}
                      />
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-xs leading-[18px] whitespace-nowrap text-[#121c2a]">
                    {user.registrationDate}
                  </td>
                  <td
                    className={`px-4 py-4 text-xs leading-[18px] whitespace-nowrap ${
                      user.lastLogin === 'Never logged in'
                        ? 'text-[#74777f] italic'
                        : 'text-[#121c2a]'
                    }`}
                  >
                    {user.lastLogin}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold ${
                        attemptsCount
                          ? 'bg-[#e6eeff] text-[#022448]'
                          : 'bg-[#e6eeff] text-[#74777f]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[15px]">
                        {attemptsCount ? 'assignment_turned_in' : 'pending'}
                      </span>
                      {attemptsCount ? `${attemptsCount} Completed` : 'None'}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      aria-label={`Actions for ${user.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#43474e] transition-colors hover:bg-[#e6eeff] hover:text-[#121c2a]"
                      onClick={(event) => {
                        if (menuUser?.id === user.id) {
                          setMenuUser(null)
                          setMenuTrigger(null)
                        } else {
                          setMenuUser(user)
                          setMenuTrigger(event.currentTarget)
                        }
                      }}
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        more_vert
                      </span>
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-center justify-between gap-2 bg-white px-4 py-2 sm:flex-row">
        <span className="text-xs leading-[18px] text-[#43474e]">
          Showing{' '}
          <span className="font-semibold text-[#121c2a]">
            {filteredUsers.length > 0 ? 1 : 0}
          </span>
          -<span className="font-semibold text-[#121c2a]">{filteredUsers.length}</span>{' '}
          of <span className="font-semibold text-[#121c2a]">2,845</span> users
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled
            aria-label="Previous page"
            className="flex h-8 items-center justify-center rounded-lg px-2 text-[#43474e] transition-colors hover:bg-[#eff4ff] hover:text-[#121c2a] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span className="material-symbols-outlined text-[18px]">
              chevron_left
            </span>
          </button>
          <button
            type="button"
            aria-current="page"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#022448] text-xs leading-4 font-semibold text-white"
          >
            1
          </button>
          {[2, 3].map((page) => (
            <button
              key={page}
              type="button"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-xs leading-4 text-[#43474e] transition-colors hover:bg-[#eff4ff] hover:text-[#121c2a]"
            >
              {page}
            </button>
          ))}
          <span className="w-6 select-none text-center text-xs text-[#74777f]">
            ...
          </span>
          <button
            type="button"
            className="flex h-8 w-9 items-center justify-center rounded-lg text-xs leading-4 text-[#43474e] transition-colors hover:bg-[#eff4ff] hover:text-[#121c2a]"
          >
            356
          </button>
          <button
            type="button"
            aria-label="Next page"
            className="flex h-8 items-center justify-center rounded-lg px-2 text-[#43474e] transition-colors hover:bg-[#eff4ff] hover:text-[#121c2a]"
          >
            <span className="material-symbols-outlined text-[18px]">
              chevron_right
            </span>
          </button>
        </div>
      </div>

      <UserActionMenu
        user={menuUser}
        triggerElement={menuTrigger}
        onClose={() => {
          setMenuUser(null)
          setMenuTrigger(null)
        }}
        onDetails={(user) => handleAction(() => onDetails(user), user)}
        onHistory={(user) => handleAction(() => onHistory(user), user)}
        onToggleStatus={(user) =>
          handleAction(() => onStatusChange(user), user)
        }
      />
    </section>
  )
}

export default UsersTable
