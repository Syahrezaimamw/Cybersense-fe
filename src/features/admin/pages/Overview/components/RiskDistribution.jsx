const riskLevels = [
  {
    label: 'Low Risk',
    value: '1,566',
    percentage: '38.0%',
    color: '#2F8F5B',
    dotColor: 'bg-[#2F8F5B]',
    badgeBackground: 'bg-[#EBF6F0]',
  },
  {
    label: 'Medium Risk',
    value: '2,212',
    percentage: '53.7%',
    color: '#D9922B',
    dotColor: 'bg-[#D9922B]',
    badgeBackground: 'bg-[#FDF6EC]',
  },
  {
    label: 'High Risk',
    value: '342',
    percentage: '8.3%',
    color: '#C94A4A',
    dotColor: 'bg-[#C94A4A]',
    badgeBackground: 'bg-[#FBEAEA]',
  },
]

function RiskDistribution() {
  return (
    <section className="flex flex-col justify-between rounded-xl bg-white p-6 shadow-sm lg:col-span-5">
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl leading-7 font-semibold text-[#121c2a]">
                Risk Distribution
              </h2>
              <p className="mt-0.5 text-xs leading-[18px] text-[#505f7b]">
                Breakdown across evaluated participants
              </p>
            </div>
          </div>

          <div className="relative my-6 flex items-center justify-center">
            <svg
              aria-label="Risk distribution: 38.0% low, 53.7% medium, 8.3% high"
              className="h-48 w-48 -rotate-90 transform"
              role="img"
              viewBox="0 0 160 160"
            >
              <circle
                cx="80"
                cy="80"
                r="62"
                strokeWidth="18"
                className="fill-none stroke-[#e6eeff]"
              />
              <circle
                cx="80"
                cy="80"
                r="62"
                stroke="#2F8F5B"
                strokeWidth="18"
                strokeDasharray="148.06 389.56"
                strokeDashoffset="0"
                className="fill-none transition-all duration-700 ease-out hover:opacity-90"
              />
              <circle
                cx="80"
                cy="80"
                r="62"
                stroke="#D9922B"
                strokeWidth="18"
                strokeDasharray="209.19 389.56"
                strokeDashoffset="-148.06"
                className="fill-none transition-all duration-700 ease-out hover:opacity-90"
              />
              <circle
                cx="80"
                cy="80"
                r="62"
                stroke="#C94A4A"
                strokeWidth="18"
                strokeDasharray="32.33 389.56"
                strokeDashoffset="-357.25"
                className="fill-none transition-all duration-700 ease-out hover:opacity-90"
              />
            </svg>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[28px] leading-tight font-bold text-[#121c2a]">
                4,120
              </span>
              <span className="text-[11px] leading-[14px] font-semibold tracking-wider text-[#505f7b] uppercase">
                Total Assessments
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            {riskLevels.map((risk) => (
              <div
                key={risk.label}
                className="flex items-center justify-between rounded-lg bg-[#eff4ff] p-2.5 transition-colors hover:bg-[#e6eeff]"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-3 w-3 shrink-0 rounded-full ${risk.dotColor}`}
                  />
                  <span className="text-xs leading-4 font-medium tracking-[0.01em] text-[#121c2a]">
                    {risk.label}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs leading-4 font-medium tracking-[0.01em] text-[#505f7b]">
                    {risk.value}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] leading-[14px] font-semibold tracking-[0.03em] ${risk.badgeBackground}`}
                    style={{ color: risk.color }}
                  >
                    {risk.percentage}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default RiskDistribution
