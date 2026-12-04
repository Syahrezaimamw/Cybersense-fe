import { PAGE_SIZE } from '../utils/recommendationHelpers'
import { QUESTION_CATEGORIES } from '../../Questions/data/questionsData'

function RecommendationsTable({
  filteredRecommendations,
  query,
  category,
  currentPage,
  onQueryChange,
  onCategoryChange,
  onPageChange,
  onAdd,
  onView,
  onEdit,
  onDelete,
  questionsById,
}) {
  const totalPages = Math.max(
    1,
    Math.ceil(filteredRecommendations.length / PAGE_SIZE),
  )
  const activePage = Math.min(Math.max(1, currentPage), totalPages)
  const start = (activePage - 1) * PAGE_SIZE
  const pageRecommendations = filteredRecommendations.slice(
    start,
    start + PAGE_SIZE,
  )
  const range =
    filteredRecommendations.length === 0
      ? '0'
      : `${start + 1}-${start + pageRecommendations.length}`

  return (
    <section className="overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="flex flex-col items-stretch justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
        <div className="flex w-full items-center justify-between gap-4 lg:w-auto">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-slate-500">
              verified_user
            </span>
            <h2 className="text-base font-semibold text-slate-900">
              Security Recommendations
            </h2>
          </div>
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0d1f38] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1a3254] lg:hidden"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>Add Recommendation</span>
          </button>
        </div>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <label className="relative w-full sm:w-56">
            <span className="material-symbols-outlined absolute top-1/2 left-3 -translate-y-1/2 text-[18px] text-slate-400">
              search
            </span>
            <input
              type="text"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search recommendations..."
              aria-label="Search recommendations"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 text-xs text-slate-800 transition-all placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-600 focus:outline-none"
            />
          </label>

          <div className="relative w-full sm:w-48">
            <select
              value={category}
              onChange={(event) => onCategoryChange(event.target.value)}
              aria-label="Filter by category"
              className="h-9 w-full cursor-pointer appearance-none rounded-lg border border-slate-200 bg-slate-50 pr-8 pl-3 text-xs font-medium text-slate-800 transition-all focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-600 focus:outline-none"
            >
              <option value="ALL">All Categories</option>
              {QUESTION_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-[18px] text-slate-400">
              expand_more
            </span>
          </div>

          <button
            type="button"
            onClick={onAdd}
            className="hidden flex-shrink-0 items-center gap-1.5 rounded-lg bg-[#0d1f38] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1a3254] active:translate-y-px lg:inline-flex"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>Add Recommendation</span>
          </button>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full table-fixed divide-y divide-slate-100 text-left text-xs">
          <thead className="border-b border-slate-200/80 bg-slate-50/80 font-semibold tracking-wider text-slate-500 uppercase">
            <tr>
              <th className="w-[7%] px-4 py-3 text-left font-semibold text-slate-700">
                ID
              </th>
              <th className="w-[33%] px-4 py-3 font-semibold text-slate-700">
                Recommendation Title
              </th>
              <th className="w-[10%] px-4 py-3 font-semibold text-slate-700">
                Question ID
              </th>
              <th className="w-[24%] px-4 py-3 font-semibold text-slate-700">
                Category
              </th>
              <th className="w-[14%] px-4 py-3 font-semibold text-slate-700">
                Last Updated
              </th>
              <th className="w-[12%] px-4 py-3 text-right font-semibold text-slate-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {pageRecommendations.length > 0 ? (
              pageRecommendations.map((recommendation) => (
                <tr
                  key={recommendation.id}
                  className="transition-colors hover:bg-slate-50/80"
                >
                  <td className="px-4 py-3.5 font-semibold whitespace-nowrap text-slate-900">
                    {recommendation.id}
                  </td>
                  <td className="break-words px-4 py-3.5 leading-snug font-medium text-slate-900">
                    <button
                      type="button"
                      onClick={() => onView(recommendation)}
                      className="group cursor-pointer text-left leading-snug font-medium text-slate-900 transition-colors hover:text-blue-600 hover:underline"
                    >
                      {recommendation.title}
                    </button>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <span
                      title={questionsById[recommendation.questionId]?.en ?? ''}
                      className="inline-flex cursor-help items-center rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700"
                    >
                      {recommendation.questionId}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center rounded-full border border-blue-100/80 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                      {recommendation.category}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-normal whitespace-nowrap text-slate-500">
                    {recommendation.lastUpdated}
                  </td>
                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        title="Edit Recommendation"
                        aria-label={`Edit ${recommendation.id}`}
                        onClick={() => onEdit(recommendation)}
                        className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-blue-700"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          edit
                        </span>
                      </button>
                      <button
                        type="button"
                        title="Delete Recommendation"
                        aria-label={`Delete ${recommendation.id}`}
                        onClick={() => onDelete(recommendation)}
                        className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-700"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          delete
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-slate-400">
                  No recommendations match your search or filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 bg-slate-50/50 p-4 sm:flex-row">
        <span className="text-xs text-slate-500">
          Showing <span className="font-semibold text-slate-700">{range}</span>{' '}
          of{' '}
          <span className="font-semibold text-slate-700">
            {filteredRecommendations.length}
          </span>{' '}
          recommendations
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={activePage <= 1}
            onClick={() => onPageChange(activePage - 1)}
            className={`flex h-8 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium ${
              activePage <= 1
                ? 'cursor-not-allowed text-slate-400 opacity-60'
                : 'text-slate-700 transition-colors hover:bg-slate-100'
            }`}
          >
            <span className="material-symbols-outlined text-[15px]">
              chevron_left
            </span>
            <span>Previous</span>
          </button>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <button
                key={page}
                type="button"
                aria-current={page === activePage ? 'page' : undefined}
                onClick={() => page !== activePage && onPageChange(page)}
                className={`h-8 w-8 rounded-md text-xs transition-colors ${
                  page === activePage
                    ? 'bg-[#0d1f38] font-semibold text-white shadow-xs'
                    : 'border border-slate-200 bg-white font-medium text-slate-700 hover:bg-slate-100'
                }`}
              >
                {page}
              </button>
            ),
          )}
          <button
            type="button"
            disabled={activePage >= totalPages}
            onClick={() => onPageChange(activePage + 1)}
            className={`flex h-8 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium ${
              activePage >= totalPages
                ? 'cursor-not-allowed text-slate-400 opacity-60'
                : 'text-slate-700 transition-colors hover:bg-slate-100'
            }`}
          >
            <span>Next</span>
            <span className="material-symbols-outlined text-[15px]">
              chevron_right
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default RecommendationsTable
