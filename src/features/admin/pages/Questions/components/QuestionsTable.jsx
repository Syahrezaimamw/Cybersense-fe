import { useEffect } from 'react'
import { PAGE_SIZE } from '../utils/questionHelpers'
import { QUESTION_CATEGORIES } from '../data/questionsData'

function QuestionsTable({
  filteredQuestions,
  query,
  category,
  currentPage,
  onQueryChange,
  onCategoryChange,
  onPageChange,
  onAdd,
  onEdit,
  onDelete,
}) {
  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE))
  const activePage = Math.min(Math.max(1, currentPage), totalPages)
  const start = (activePage - 1) * PAGE_SIZE
  const pageQuestions = filteredQuestions.slice(start, start + PAGE_SIZE)
  const range =
    filteredQuestions.length === 0
      ? '0'
      : `${start + 1}-${start + pageQuestions.length}`

  useEffect(() => {
    if (activePage !== currentPage) onPageChange(activePage)
  }, [activePage, currentPage, onPageChange])

  return (
    <section className="overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="flex flex-col items-stretch justify-between gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[20px] text-slate-500">
            format_list_bulleted
          </span>
          <h2 className="text-base font-semibold text-slate-900">
            Assessment Questions
          </h2>
        </div>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <label className="relative w-full sm:w-72">
            <span className="material-symbols-outlined absolute top-1/2 left-3 -translate-y-1/2 text-[18px] text-slate-400">
              search
            </span>
            <input
              type="text"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search questions..."
              aria-label="Search questions"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 text-xs text-slate-800 transition-all placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-600 focus:outline-none"
            />
          </label>

          <div className="relative w-full sm:w-56">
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
            className="flex h-9 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0d1f38] px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1a3254] active:translate-y-px sm:w-auto"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>Add Question</span>
          </button>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200/80 bg-slate-50/80 font-semibold tracking-wider text-slate-500 uppercase">
              <th className="w-[8%] px-4 py-3.5">Question ID</th>
              <th className="w-[36%] px-4 py-3.5">Question Text</th>
              <th className="w-[24%] px-4 py-3.5">Category</th>
              <th className="w-[16%] px-4 py-3.5">Scoring Type</th>
              <th className="w-[10%] px-4 py-3.5">Last Updated</th>
              <th className="w-[6%] min-w-[70px] px-4 py-3.5 text-center">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {pageQuestions.length > 0 ? (
              pageQuestions.map((question) => (
                <tr
                  key={question.id}
                  className="transition-colors hover:bg-slate-50/80"
                >
                  <td className="px-4 py-3.5 font-semibold whitespace-nowrap text-slate-900">
                    {question.id}
                  </td>
                  <td className="px-4 py-3.5 leading-relaxed font-normal text-slate-800">
                    {question.en}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-2.5 py-0.5 text-[11px] font-medium text-blue-700">
                      {question.category}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    {question.scoringType === 'Reverse Scoring' ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-800">
                        <span className="material-symbols-outlined text-[15px] text-amber-600">
                          swap_vert
                        </span>
                        Reverse Scoring
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
                        <span className="material-symbols-outlined text-[15px] text-blue-600">
                          trending_up
                        </span>
                        Direct Scoring
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 font-normal whitespace-nowrap text-slate-500">
                    {question.lastUpdated}
                  </td>
                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                    <div className="inline-flex items-center justify-center gap-1">
                      <button
                        type="button"
                        title="Edit Question"
                        aria-label={`Edit ${question.id}`}
                        onClick={() => onEdit(question)}
                        className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-700"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          edit
                        </span>
                      </button>
                      <button
                        type="button"
                        title="Delete Question"
                        aria-label={`Delete ${question.id}`}
                        onClick={() => onDelete(question.id)}
                        className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-red-500"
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
                <td
                  colSpan={6}
                  className="px-4 py-10 text-center text-slate-400"
                >
                  No questions match your search or filter.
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
            {filteredQuestions.length}
          </span>{' '}
          questions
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
                onClick={() => onPageChange(page)}
                className={`h-8 w-8 rounded-md text-xs font-medium transition-colors ${
                  page === activePage
                    ? 'bg-[#0d1f38] font-semibold text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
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

export default QuestionsTable
