import { Link } from 'react-router'

const activities = [
  {
    initials: 'HW',
    administrator: 'Dr. Hendra W.',
    avatarClass: 'bg-[#022448] text-white',
    action: 'Updated a recommendation',
    actionClass: 'bg-[#EBF6F0] text-[#2F8F5B]',
    dotClass: 'bg-[#2F8F5B]',
    targetId: '#REC-204',
    targetDescription: '2FA Guidance',
    date: 'Today, 14:32',
  },
  {
    initials: 'SS',
    administrator: 'Siti Sarah',
    avatarClass: 'bg-[#dee9fc] text-[#022448]',
    action: 'Edited an assessment question',
    actionClass: 'bg-[#d6e3ff] text-[#022448]',
    dotClass: 'bg-[#022448]',
    targetId: '#Q-18',
    targetDescription: 'Public Wi-Fi Scenario',
    date: 'Today, 11:15',
  },
  {
    initials: 'HW',
    administrator: 'Dr. Hendra W.',
    avatarClass: 'bg-[#022448] text-white',
    action: 'Activated a user account',
    actionClass: 'bg-[#EBF6F0] text-[#2F8F5B]',
    dotClass: 'bg-[#2F8F5B]',
    targetId: '#USR-8819',
    targetDescription: 'User Account',
    date: 'Yesterday, 16:40',
  },
  {
    initials: 'BP',
    administrator: 'Budi Pratama',
    avatarClass: 'bg-[#dee9fc] text-[#022448]',
    action: 'Deactivated a user account',
    actionClass: 'bg-[#FBEAEA] text-[#C94A4A]',
    dotClass: 'bg-[#C94A4A]',
    targetId: '#USR-7702',
    targetDescription: 'User Account',
    date: 'Yesterday, 09:20',
  },
  {
    initials: 'SS',
    administrator: 'Siti Sarah',
    avatarClass: 'bg-[#dee9fc] text-[#022448]',
    action: 'Updated recommendation content',
    actionClass: 'bg-[#EBF6F0] text-[#2F8F5B]',
    dotClass: 'bg-[#2F8F5B]',
    targetId: '#REC-112',
    targetDescription: 'Phishing Detection',
    date: '12 Mar 2026, 15:10',
  },
]

function RecentAdminActivity() {
  return (
    <section className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 p-6">
        <div className="flex flex-col">
          <h2 className="text-xl leading-7 font-semibold text-[#121c2a]">
            Recent Admin Activity
          </h2>
          <p className="mt-0.5 text-xs leading-[18px] text-[#505f7b]">
            Audit log of administrative configuration and user management
            actions
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/audit-log"
            className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs leading-4 font-medium tracking-[0.01em] text-[#022448] transition-colors hover:bg-[#eff4ff] hover:text-[#1e3a5f]"
          >
            <span>View Full Audit Log</span>
            <span className="material-symbols-outlined text-[16px]">
              chevron_right
            </span>
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-[#eff4ff] text-[#505f7b]">
              <th
                scope="col"
                className="px-6 py-3 text-[11px] leading-[14px] font-semibold tracking-wider uppercase"
              >
                Administrator
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-[11px] leading-[14px] font-semibold tracking-wider uppercase"
              >
                Action / Event
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-[11px] leading-[14px] font-semibold tracking-wider uppercase"
              >
                Target
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-right text-[11px] leading-[14px] font-semibold tracking-wider uppercase"
              >
                Date &amp; Time
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#e6eeff] text-sm leading-[22px] text-[#121c2a]">
            {activities.map((activity) => (
              <tr
                key={`${activity.targetId}-${activity.action}`}
                className="transition-colors hover:bg-[#eff4ff]/60"
              >
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-xs leading-4 font-semibold ${activity.avatarClass}`}
                    >
                      {activity.initials}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm leading-5 font-medium">
                        {activity.administrator}
                      </span>
                      <span className="text-[11px] leading-[14px] font-semibold text-[#505f7b]">
                        Administrator
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] leading-[14px] font-medium tracking-[0.03em] ${activity.actionClass}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${activity.dotClass}`} />
                    {activity.action}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#e6eeff] px-2 py-0.5 font-mono text-[11px] leading-[14px] tracking-[0.03em] text-[#43474e]">
                      {activity.targetId}
                    </span>
                    <span className="text-xs leading-[18px] text-[#121c2a]">
                      {activity.targetDescription}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3.5 text-right">
                  <span className="text-xs leading-4 font-medium tracking-[0.01em] text-[#121c2a]">
                    {activity.date}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between bg-[#eff4ff]/50 p-4 text-xs leading-[18px] text-[#505f7b]">
        <div />
        <div className="flex items-center gap-4">
          <span>Showing 5 of 184 system actions</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Previous Page"
              disabled
              className="rounded p-1 text-[#121c2a] hover:bg-[#e6eeff] disabled:opacity-30"
            >
              <span className="material-symbols-outlined text-[16px]">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              aria-label="Next Page"
              className="rounded p-1 text-[#121c2a] hover:bg-[#e6eeff]"
            >
              <span className="material-symbols-outlined text-[16px]">
                chevron_right
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RecentAdminActivity
