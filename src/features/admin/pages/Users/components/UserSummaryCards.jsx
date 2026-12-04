const cards = [
  {
    label: 'Total Users',
    value: '2,845',
    description: 'Registered user accounts',
    icon: 'group',
    iconBackground: 'bg-[#e6eeff]',
    iconColor: 'text-[#022448]',
    descriptionColor: 'text-[#505f7b]',
    descriptionIcon: 'school',
  },
  {
    label: 'Active Accounts',
    value: '2,710',
    description: 'Enabled accounts',
    icon: 'verified_user',
    iconBackground: 'bg-[#EBF6F0]',
    iconColor: 'text-[#2F8F5B]',
    descriptionColor: 'text-[#43474e]',
  },
  {
    label: 'Inactive Accounts',
    value: '135',
    description: 'Deactivated accounts',
    icon: 'pause_circle',
    iconBackground: 'bg-[#FDF6EC]',
    iconColor: 'text-[#D9922B]',
    descriptionColor: 'text-[#43474e]',
    indicatorColor: 'bg-[#D9922B]',
  },
]

function UserSummaryCards({ activeCount, inactiveCount }) {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {cards.map((card, index) => {
        const value =
          index === 1 ? activeCount.toLocaleString() :
          index === 2 ? inactiveCount.toLocaleString() :
          card.value

        return (
          <article
            key={card.label}
            className="flex items-center justify-between rounded-xl bg-white p-6 shadow-sm transition-all hover:shadow-md"
          >
            <div className="flex flex-col gap-1">
              <span className="text-xs leading-4 font-medium tracking-[0.01em] text-[#43474e]">
                {card.label}
              </span>
              <span className="text-[40px] leading-[48px] font-bold tracking-[-0.02em] text-[#121c2a]">
                {value}
              </span>
              <span
                className={`flex items-center gap-1 text-[11px] leading-[14px] font-semibold ${card.descriptionColor}`}
              >
                {card.descriptionIcon ? (
                  <span className="material-symbols-outlined text-[14px]">
                    {card.descriptionIcon}
                  </span>
                ) : (
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      card.indicatorColor ?? 'bg-[#2F8F5B]'
                    }`}
                  />
                )}
                {card.description}
              </span>
            </div>
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.iconBackground} ${card.iconColor}`}
            >
              <span className="material-symbols-outlined text-[24px]">
                {card.icon}
              </span>
            </div>
          </article>
        )
      })}
    </section>
  )
}

export default UserSummaryCards
