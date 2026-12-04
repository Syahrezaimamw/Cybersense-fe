const summaries = [
  {
    label: 'Total Activities',
    value: '384',
    icon: 'history',
    description: 'Recorded administrative activities',
    indicatorClass: 'bg-[#022448]',
  },
  {
    label: 'Activities Today',
    value: '14',
    icon: 'schedule',
    description: 'Activities recorded today',
    indicatorClass: 'bg-[#2F8F5B]',
  },
  {
    label: 'Account Events',
    value: '48',
    icon: 'admin_panel_settings',
    description: 'Activation & deactivation logs',
    indicatorClass: 'bg-[#D9922B]',
  },
]

function AuditSummaryCards() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {summaries.map((summary) => (
        <article
          key={summary.label}
          className="flex flex-col justify-between rounded-xl bg-white p-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs leading-4 font-semibold tracking-wider text-[#505f7b] uppercase">
              {summary.label}
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e6eeff] text-[#022448]">
              <span className="material-symbols-outlined text-[18px]">
                {summary.icon}
              </span>
            </div>
          </div>
          <div className="mt-2 flex flex-col">
            <span className="text-[40px] leading-[48px] font-bold tracking-[-0.02em] text-[#121c2a]">
              {summary.value}
            </span>
            <div className="mt-1 flex items-center gap-1.5">
              <span
                className={`h-2 w-2 rounded-full ${summary.indicatorClass}`}
              />
              <span className="text-xs leading-[18px] text-[#505f7b]">
                {summary.description}
              </span>
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}

export default AuditSummaryCards