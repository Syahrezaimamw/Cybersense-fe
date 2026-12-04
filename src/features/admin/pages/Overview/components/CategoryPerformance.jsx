const categories = [
  {
    label: 'Password Management',
    score: 56.1,
    icon: 'key',
    iconColor: 'text-[#505f7b]',
    scoreColor: 'text-[#121c2a]',
    barColor: 'bg-[#D9922B]',
  },
  {
    label: 'Email & Links',
    score: 62.4,
    icon: 'mark_email_unread',
    iconColor: 'text-[#505f7b]',
    scoreColor: 'text-[#121c2a]',
    barColor: 'bg-[#D9922B]',
  },
  {
    label: 'Internet & Public WiFi',
    score: 68.8,
    icon: 'wifi_password',
    iconColor: 'text-[#505f7b]',
    scoreColor: 'text-[#121c2a]',
    barColor: 'bg-[#D9922B]',
  },
  {
    label: 'Social Media & Privacy',
    score: 76.2,
    icon: 'share',
    iconColor: 'text-[#022448]',
    scoreColor: 'text-[#121c2a]',
    barColor: 'bg-[#2F8F5B]',
  },
  {
    label: 'Devices & Physical Security',
    score: 84.6,
    icon: 'devices',
    iconColor: 'text-[#022448]',
    scoreColor: 'text-[#121c2a]',
    barColor: 'bg-[#2F8F5B]',
  },
  {
    label: 'Awareness & Incident Reporting',
    score: 51.5,
    icon: 'report_problem',
    iconColor: 'text-[#C94A4A]',
    scoreColor: 'text-[#C94A4A]',
    barColor: 'bg-[#C94A4A]',
  },
]

const scaleLabels = ['0%', '25%', '50%', '75%', '100%']

function CategoryPerformance() {
  return (
    <section className="flex flex-col justify-between rounded-xl bg-white p-6 shadow-sm lg:col-span-7">
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h2 className="text-xl leading-7 font-semibold text-[#121c2a]">
                Category Performance
              </h2>
              <p className="mt-0.5 text-xs leading-[18px] text-[#505f7b]">
                Average score across 6 CyberSense assessment domains
              </p>
            </div>
          </div>

          <div className="mt-2 flex flex-col gap-4">
            {categories.map((category) => (
              <div key={category.label} className="group">
                <div className="mb-1.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`material-symbols-outlined text-[18px] ${category.iconColor}`}
                    >
                      {category.icon}
                    </span>
                    <span className="text-xs leading-4 font-medium tracking-[0.01em] text-[#121c2a]">
                      {category.label}
                    </span>
                  </div>
                  <span
                    className={`text-base leading-6 font-bold ${category.scoreColor}`}
                  >
                    {category.score}%
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-[#e6eeff]">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${category.barColor}`}
                    style={{ width: `${category.score}%` }}
                  />
                </div>
              </div>
            ))}

            <div className="flex justify-between border-t border-[#e6eeff] pt-4 text-[11px] leading-[14px] font-semibold text-[#505f7b]">
              {scaleLabels.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CategoryPerformance
