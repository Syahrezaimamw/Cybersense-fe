const cards = [
  {
    label: 'Total Questions',
    value: '18',
    description: 'Assessment questions',
    icon: 'quiz',
    iconClasses: 'bg-blue-50 text-blue-700 border-blue-100',
  },
  {
    label: 'Total Categories',
    value: '6',
    description: 'Security behavior categories',
    icon: 'grid_view',
    iconClasses: 'bg-slate-100 text-slate-700 border-slate-200',
  },
]

function QuestionSummaryCards({ totalQuestions }) {
  return (
    <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {cards.map((card, index) => (
        <article
          key={card.label}
          className="flex items-center justify-between rounded-xl bg-white p-6 shadow-sm transition-all hover:shadow-md"
        >
          <div>
            <span className="block text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              {card.label}
            </span>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-3xl font-bold tracking-tight text-slate-900">
                {index === 0 ? totalQuestions : card.value}
              </span>
            </div>
            <span className="mt-0.5 block text-xs font-normal text-slate-500">
              {card.description}
            </span>
          </div>
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl border ${card.iconClasses}`}
          >
            <span className="material-symbols-outlined text-[24px]">
              {card.icon}
            </span>
          </div>
        </article>
      ))}
    </section>
  )
}

export default QuestionSummaryCards
