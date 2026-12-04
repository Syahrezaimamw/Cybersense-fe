const metrics = [
  {
    label: 'Total Registered Users',
    value: '2,845',
    icon: 'group',
    iconBackground: 'bg-[#d6e3ff]/40',
    iconColor: 'text-[#022448]',
    valueColor: 'text-[#121c2a]',
  },
  {
    label: 'Completed Assessments',
    value: '4,120',
    icon: 'assignment_turned_in',
    iconBackground: 'bg-[#dee9fc]',
    iconColor: 'text-[#1e3a5f]',
    valueColor: 'text-[#121c2a]',
  },
  {
    label: 'Average Overall Score',
    value: '68.4%',
    icon: 'speed',
    iconBackground: 'bg-[#EBF6F0]',
    iconColor: 'text-[#2F8F5B]',
    valueColor: 'text-[#121c2a]',
  },
  {
    label: 'High Risk Assessments',
    value: '342',
    icon: 'gpp_maybe',
    iconBackground: 'bg-[#FBEAEA]',
    iconColor: 'text-[#C94A4A]',
    valueColor: 'text-[#C94A4A]',
  },
]

function MetricCards() {
  return (
    <section
      aria-label="Key platform statistics"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {metrics.map((metric) => (
        <article
          key={metric.label}
          className="flex flex-col justify-between rounded-xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs leading-4 font-medium tracking-[0.01em] text-[#505f7b]">
              {metric.label}
            </span>
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-lg ${metric.iconBackground} ${metric.iconColor}`}
            >
              <span className="material-symbols-outlined text-[20px]">
                {metric.icon}
              </span>
            </div>
          </div>
          <div
            className={`text-[40px] leading-[48px] font-bold tracking-[-0.02em] ${metric.valueColor}`}
          >
            {metric.value}
          </div>
        </article>
      ))}
    </section>
  )
}

export default MetricCards
