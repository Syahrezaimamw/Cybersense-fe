import { activityFilterOptions } from '../data/auditLogData'

const dateRanges = [
  'All Time',
  'Today',
  'Yesterday',
  'Last 7 Days',
  'Last 30 Days',
  'Last 90 Days',
]

function AuditHistory({
  activities,
  totalCount,
  currentPage,
  pageSize,
  totalPages,
  search,
  activityFilter,
  dateRange,
  onSearchChange,
  onActivityFilterChange,
  onDateRangeChange,
  onPageChange,
  onResetFilters,
}) {
  const isEmpty = activities.length === 0
  const firstItem = isEmpty ? 0 : (currentPage - 1) * pageSize + 1
  const lastItem = isEmpty ? 0 : firstItem + activities.length - 1
  const visiblePages = Array.from({ length: totalPages }, (_, index) => index + 1)
    .filter(
      (page) =>
        page === 1 ||
        page === totalPages ||
        Math.abs(page - currentPage) <= 1,
    )
    .reduce((pages, page, index, visible) => {
      if (index > 0 && page - visible[index - 1] > 1) pages.push('ellipsis')
      pages.push(page)
      return pages
    }, [])

  return (
    <section className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="flex flex-col justify-between gap-4 bg-white p-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-base leading-6 font-semibold text-[#121c2a]">
            Activity History
          </h2>
          <p className="text-xs leading-[18px] text-[#505f7b]">
            Chronological register of administrative modifications
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="relative min-w-[240px] flex-1">
            <span className="material-symbols-outlined absolute top-1/2 left-3 -translate-y-1/2 text-[18px] text-[#505f7b]">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search activities..."
              aria-label="Search activities"
              className="h-10 w-full rounded-lg bg-[#eff4ff] pr-3 pl-9 text-xs leading-[18px] text-[#121c2a] transition-all placeholder:text-[#74777f] focus:ring-2 focus:ring-[#022448]/20 focus:outline-none"
            />
          </label>

          <label className="relative">
            <select
              value={activityFilter}
              onChange={(event) => onActivityFilterChange(event.target.value)}
              aria-label="Filter activities"
              className="h-10 cursor-pointer appearance-none rounded-lg bg-[#eff4ff] py-0 pr-8 pl-3 text-xs leading-[18px] text-[#121c2a] transition-all focus:ring-2 focus:ring-[#022448]/20 focus:outline-none"
            >
              <option value="all">All Activities</option>
              {activityFilterOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-[18px] text-[#505f7b]">
              expand_more
            </span>
          </label>

          <label className="relative">
            <select
              aria-label="Date range"
              value={dateRange}
              onChange={(event) => onDateRangeChange(event.target.value)}
              className="h-10 cursor-pointer appearance-none rounded-lg bg-[#eff4ff] py-0 pr-8 pl-3 text-xs leading-[18px] text-[#121c2a] transition-all focus:ring-2 focus:ring-[#022448]/20 focus:outline-none"
            >
              {dateRanges.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-[18px] text-[#505f7b]">
              expand_more
            </span>
          </label>
        </div>
      </div>

      <div className={isEmpty ? 'hidden' : 'w-full overflow-x-auto'}>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#eff4ff] text-xs leading-4 tracking-wider text-[#505f7b] uppercase">
              <th className="px-4 py-3 font-semibold">Administrator</th>
              <th className="px-4 py-3 font-semibold">Activity</th>
              <th className="px-4 py-3 font-semibold">Target</th>
              <th className="px-4 py-3 font-semibold">Date &amp; Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e6eeff]">
            {activities.map((activity) => (
              <tr
                key={activity.id}
                className="group transition-colors hover:bg-[#eff4ff]/50"
              >
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] leading-[14px] font-bold ${activity.avatarClass}`}
                    >
                      {activity.initials}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm leading-tight font-semibold text-[#121c2a]">
                        {activity.administrator}
                      </span>
                      <span className="text-[11px] leading-[14px] text-[#505f7b] uppercase">
                        Administrator
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] leading-[14px] font-semibold ${activity.activityClass}`}
                  >
                    <span className="material-symbols-outlined text-[14px]">
                      {activity.activityIcon}
                    </span>
                    {activity.activity}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded bg-[#dee9fc] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium text-[#022448]">
                      {activity.targetId}
                    </span>
                    <span className="max-w-xs truncate text-sm leading-[22px] font-medium text-[#121c2a]">
                      {activity.targetName}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <span className="text-xs leading-[18px] text-[#505f7b]">
                    {activity.date}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isEmpty && (
        <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#dee9fc] text-[#505f7b]">
            <span className="material-symbols-outlined text-[24px]">
              filter_list_off
            </span>
          </div>
          <h3 className="text-base leading-6 font-semibold text-[#121c2a]">
            No audit records match your criteria
          </h3>
          <p className="mt-1 max-w-sm text-xs leading-[18px] text-[#505f7b]">
            Try clearing your search query or adjusting your filters to view
            historical system activities.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 rounded-lg bg-[#e6eeff] px-4 py-1.5 text-[11px] leading-[14px] font-semibold text-[#022448] transition-colors hover:bg-[#dee9fc]"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {!isEmpty && (
        <div className="flex flex-col items-center justify-between gap-2 bg-white p-4 sm:flex-row">
          <span className="text-xs leading-[18px] text-[#505f7b]">
            Showing{' '}
            <span className="font-semibold text-[#121c2a]">
              {firstItem}-{lastItem}
            </span>{' '}
            of{' '}
            <span className="font-semibold text-[#121c2a]">{totalCount}</span>{' '}
            activities
          </span>
          {totalPages > 1 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
                className="rounded-lg px-3 py-1.5 text-xs leading-4 text-[#505f7b] transition-colors hover:bg-[#e6eeff] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              {visiblePages.map((page, index) =>
                page === 'ellipsis' ? (
                  <span
                    key={`ellipsis-${index}`}
                    className="px-1 text-xs leading-4 text-[#505f7b]"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={page}
                    type="button"
                    aria-current={page === currentPage ? 'page' : undefined}
                    onClick={() => onPageChange(page)}
                    className={`h-8 w-8 rounded-lg text-xs leading-4 transition-colors ${
                      page === currentPage
                        ? 'bg-[#022448] font-semibold text-white'
                        : 'text-[#505f7b] hover:bg-[#e6eeff]'
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                className="rounded-lg px-3 py-1.5 text-xs leading-4 text-[#505f7b] transition-colors hover:bg-[#e6eeff] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  )
}

export default AuditHistory