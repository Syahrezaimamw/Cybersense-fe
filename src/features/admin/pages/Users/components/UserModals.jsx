import { assessmentsData, getCategoryProgressColor, getRiskInfo } from '../data/usersData'

function ModalShell({ children, onClose, size = 'max-w-2xl' }) {
  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-900/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`relative my-auto flex max-h-[90vh] w-full ${size} flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl`}
      >
        {children}
      </div>
    </div>
  )
}

function ModalHeader({ icon, title, subtitle, onClose, backButton }) {
  return (
    <div className="flex shrink-0 items-center justify-between border-b border-slate-100 p-6">
      <div className="flex items-center gap-3">
        {backButton ? (
          <button
            type="button"
            title="Back to history"
            onClick={backButton}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[#43474e] transition-colors hover:bg-[#eff4ff] hover:text-[#121c2a]"
          >
            <span className="material-symbols-outlined text-[20px]">
              arrow_back
            </span>
          </button>
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e6eeff] text-[#022448]">
            <span className="material-symbols-outlined text-[24px]">{icon}</span>
          </div>
        )}
        <div className="flex flex-col">
          <h3 className="text-base leading-6 font-semibold text-[#121c2a]">
            {title}
          </h3>
          <span className="text-[11px] leading-[14px] font-semibold text-[#43474e]">
            {subtitle}
          </span>
        </div>
      </div>
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="flex h-9 w-9 items-center justify-center rounded-xl text-[#43474e] transition-colors hover:bg-[#eff4ff] hover:text-[#121c2a]"
      >
        <span className="material-symbols-outlined text-[20px]">close</span>
      </button>
    </div>
  )
}

function ModalFooter({ children, className = '' }) {
  return (
    <div
      className={`flex shrink-0 items-center border-t border-slate-100 bg-slate-50/50 p-4 sm:p-6 ${className}`}
    >
      {children}
    </div>
  )
}

function CloseButton({ onClick, children = 'Close' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-xl bg-[#022448] px-5 py-2.5 text-sm leading-5 font-medium text-white shadow-sm transition-colors hover:bg-[#1e3a5f]"
    >
      {children}
    </button>
  )
}

function StatusBadge({ status }) {
  const active = status === 'Active'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] leading-[14px] font-semibold ${
        active
          ? 'bg-[#EBF6F0] text-[#2F8F5B]'
          : 'bg-[#e6eeff] text-[#43474e]'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-[#2F8F5B]' : 'bg-[#74777f]'}`}
      />
      {status}
    </span>
  )
}

function AccountDetails({ user, onClose }) {
  const attempts = assessmentsData[user.email] ?? []
  return (
    <ModalShell onClose={onClose}>
      <ModalHeader
        icon="badge"
        title="Account Details"
        subtitle="User profile and cybersecurity access metadata"
        onClose={onClose}
      />
      <div className="flex-1 space-y-6 overflow-y-auto p-6">
        <div className="flex items-center gap-4 rounded-xl border border-[#e6eeff] bg-[#eff4ff] p-4">
          <div
            className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full text-base leading-6 font-semibold shadow-sm ${user.avatarClass}`}
          >
            {user.avatar}
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-base leading-6 font-semibold text-[#121c2a]">
              {user.name}
            </span>
            <span className="truncate text-xs leading-[18px] text-[#43474e]">
              {user.email}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            { label: 'User ID', value: user.id, className: 'font-mono font-semibold' },
            {
              label: 'Account Status',
              value: <StatusBadge status={user.status} />,
            },
            {
              label: 'Registration Date',
              value: user.registrationDate,
            },
            { label: 'Last Login', value: user.lastLogin },
          ].map(({ label, value, className = '' }) => (
            <div
              key={label}
              className="flex flex-col gap-1 rounded-xl border border-slate-200/80 bg-white p-3.5"
            >
              <span className="text-[11px] leading-[14px] font-semibold tracking-wider text-[#43474e] uppercase">
                {label}
              </span>
              <span className={`text-sm leading-5 text-[#121c2a] ${className}`}>
                {value}
              </span>
            </div>
          ))}
          <div className="flex flex-col gap-1.5 rounded-xl border border-slate-200/80 bg-white p-3.5 sm:col-span-2">
            <span className="text-[11px] leading-[14px] font-semibold tracking-wider text-[#43474e] uppercase">
              Completed Assessments
            </span>
            <div className="pt-0.5">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] leading-[14px] font-semibold ${
                  attempts.length
                    ? 'bg-[#e6eeff] text-[#022448]'
                    : 'bg-[#e6eeff] text-[#74777f]'
                }`}
              >
                <span className="material-symbols-outlined text-[15px]">
                  {attempts.length ? 'assignment_turned_in' : 'pending'}
                </span>
                {attempts.length
                  ? `${attempts.length} Completed`
                  : 'None Completed'}
              </span>
            </div>
          </div>
        </div>
      </div>
      <ModalFooter className="justify-end">
        <CloseButton onClick={onClose} />
      </ModalFooter>
    </ModalShell>
  )
}

function AssessmentHistory({ user, onClose, onSelectAttempt }) {
  const attempts = assessmentsData[user.email] ?? []
  const latest = attempts[attempts.length - 1]
  const latestRisk = latest ? getRiskInfo(latest.score) : null

  return (
    <ModalShell onClose={onClose}>
      <ModalHeader
        icon="history_edu"
        title="Assessment History"
        subtitle={`Completed attempts for ${user.name}`}
        onClose={onClose}
      />
      <div className="flex-1 space-y-6 overflow-y-auto p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center justify-between rounded-xl border border-[#e6eeff] bg-[#eff4ff] p-4">
            <div className="flex flex-col">
              <span className="text-[11px] leading-[14px] font-semibold text-[#43474e]">
                Total Completed
              </span>
              <span className="mt-1 text-[28px] leading-9 font-bold text-[#022448]">
                {attempts.length} Completed
              </span>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6eeff] text-[#022448]">
              <span className="material-symbols-outlined text-[24px]">
                fact_check
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-[#e6eeff] bg-[#eff4ff] p-4">
            <div className="flex min-w-0 flex-col">
              <span className="text-[11px] leading-[14px] font-semibold text-[#43474e]">
                Latest Score
              </span>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <span className="text-[28px] leading-9 font-bold text-[#121c2a]">
                  {latest ? `${latest.score.toFixed(1)}%` : '—'}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold ${
                    latestRisk?.badgeClass ?? 'bg-[#e6eeff] text-[#74777f]'
                  }`}
                >
                  {latestRisk
                    ? `${latestRisk.label} (${latestRisk.subLabel})`
                    : 'No Data'}
                </span>
              </div>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6eeff] text-[#505f7b]">
              <span className="material-symbols-outlined text-[24px]">
                trending_up
              </span>
            </div>
          </div>
        </div>

        {attempts.length > 0 ? (
          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
            <table className="w-full text-left text-xs leading-[18px]">
              <thead className="bg-[#eff4ff] text-[11px] leading-[14px] font-semibold text-[#43474e] uppercase">
                <tr className="border-b border-slate-200">
                  <th className="px-4 py-3">Attempt / Completion Date</th>
                  <th className="px-4 py-3">Overall Score</th>
                  <th className="px-4 py-3">Risk Classification</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {attempts.map((attempt, index) => {
                  const attemptNumber = index + 1
                  const risk = getRiskInfo(attempt.score)
                  return (
                    <tr
                      key={`${attempt.date}-${attempt.attemptNumber}`}
                      className="transition-colors hover:bg-[#eff4ff]/40"
                    >
                      <td className="px-4 py-3 whitespace-nowrap text-[#121c2a]">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1e3a5f] text-[11px] leading-[14px] font-bold text-white">
                            {attemptNumber}
                          </span>
                          <div className="flex flex-col">
                            <span className="text-base leading-6 font-semibold">
                              Attempt {attemptNumber}
                            </span>
                            <span className="text-xs leading-[18px] text-[#43474e]">
                              {attempt.date}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td
                        className={`px-4 py-3 whitespace-nowrap font-semibold ${risk.colorClass}`}
                      >
                        <span className="text-base leading-6">
                          {attempt.score.toFixed(1)}%
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] leading-[14px] font-semibold ${risk.badgeClass}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${risk.barColor}`}
                          />
                          {risk.fullLabel}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          className="inline-flex items-center gap-1 rounded-lg bg-[#eff4ff] px-3 py-1.5 text-[11px] leading-[14px] font-semibold text-[#022448] transition-colors hover:bg-[#e6eeff]"
                          onClick={() =>
                            onSelectAttempt(attempt, attemptNumber)
                          }
                        >
                          <span>View Details</span>
                          <span className="material-symbols-outlined text-[15px]">
                            arrow_forward
                          </span>
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6eeff] text-[#74777f]">
              <span className="material-symbols-outlined text-[32px]">
                assignment_late
              </span>
            </div>
            <span className="text-base leading-6 font-semibold text-[#121c2a]">
              No Completed Assessments
            </span>
            <p className="max-w-sm text-xs leading-[18px] text-[#43474e]">
              This user has not completed any cybersecurity assessment sessions
              yet.
            </p>
          </div>
        )}
      </div>
      <ModalFooter className="justify-between gap-4">
        <span className="text-[11px] leading-[14px] font-semibold text-[#43474e]">
          {attempts.length === 0
            ? 'Showing 0 completed assessment records'
            : `Showing ${attempts.length} assessment record${attempts.length > 1 ? 's' : ''} (Attempt 1 to Attempt ${attempts.length})`}
        </span>
        <CloseButton onClick={onClose} />
      </ModalFooter>
    </ModalShell>
  )
}

function AssessmentDetail({ user, attempt, attemptNumber, onClose, onBack }) {
  const risk = getRiskInfo(attempt.score)
  return (
    <ModalShell onClose={onClose}>
      <ModalHeader
        title={`Assessment Detail – Attempt ${attemptNumber}`}
        subtitle={`${user.name} • Completed on ${attempt.date}`}
        onClose={onClose}
        backButton={onBack}
      />
      <div className="flex-1 space-y-6 overflow-y-auto p-6">
        <div className="flex items-center justify-between rounded-xl border border-[#e6eeff] bg-[#eff4ff] p-4">
          <div className="flex flex-col">
            <span className="text-[11px] leading-[14px] font-semibold text-[#43474e]">
              Overall Cybersecurity Score
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-[40px] leading-[48px] font-bold text-[#022448]">
                {attempt.score.toFixed(1)}%
              </span>
              <span className="text-xs leading-4 text-[#43474e]">/ 100%</span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span className="text-[11px] leading-[14px] font-semibold text-[#43474e]">
              Risk Classification
            </span>
            <span
              className={`rounded-full px-3 py-1 text-[11px] leading-[14px] font-semibold ${risk.badgeClass}`}
            >
              {risk.label} ({risk.subLabel})
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] leading-[14px] font-semibold tracking-wider text-[#43474e] uppercase">
              Cybersecurity Category Scores
            </span>
            <span className="text-[11px] leading-[14px] font-semibold text-[#74777f]">
              6 Categories Evaluated
            </span>
          </div>
          <div className="flex flex-col gap-3">
            {attempt.categories.map((category) => (
              <div
                key={category.name}
                className="flex flex-col gap-1.5 rounded-xl border border-slate-100 bg-[#eff4ff]/60 p-3"
              >
                <div className="flex items-center justify-between text-xs leading-[18px] font-medium">
                  <span className="font-semibold text-[#121c2a]">
                    {category.name}
                  </span>
                  <span className="font-bold text-[#121c2a]">
                    {category.score}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#e6eeff]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${getCategoryProgressColor(category.score)}`}
                    style={{ width: `${category.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <ModalFooter className="justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm leading-5 font-medium text-[#022448] transition-colors hover:bg-[#e6eeff]"
        >
          <span className="material-symbols-outlined text-[18px]">
            arrow_back
          </span>
          Back to Assessment History
        </button>
        <CloseButton onClick={onClose} />
      </ModalFooter>
    </ModalShell>
  )
}

function ConfirmStatusChange({ user, onClose, onConfirm }) {
  const isActive = user.status === 'Active'
  return (
    <ModalShell onClose={onClose} size="max-w-lg">
      <ModalHeader
        icon={isActive ? 'warning' : 'verified_user'}
        title={`${isActive ? 'Deactivate' : 'Activate'} User Account`}
        subtitle="Account status configuration confirmation"
        onClose={onClose}
      />
      <div className="flex-1 space-y-4 overflow-y-auto p-6">
        <p className="text-sm leading-[22px] text-[#43474e]">
          {isActive
            ? `Are you sure you want to deactivate ${user.name}'s account? The user will temporarily be unable to access CyberSense assessments until reactivated.`
            : `Are you sure you want to activate ${user.name}'s account? The user will immediately regain access to CyberSense portal assessments and safety modules.`}
        </p>
        <div className="flex flex-col gap-1 rounded-xl border border-[#e6eeff] bg-[#eff4ff] p-4">
          <span className="text-base leading-6 font-semibold text-[#121c2a]">
            {user.name}
          </span>
          <span className="text-xs leading-[18px] text-[#43474e]">
            {user.email}
          </span>
        </div>
      </div>
      <ModalFooter className="justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl px-5 py-2.5 text-sm leading-5 font-medium text-[#505f7b] transition-colors hover:bg-[#e6eeff]"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className={`rounded-xl px-5 py-2.5 text-sm leading-5 font-medium text-white shadow-sm transition-colors ${
            isActive
              ? 'bg-[#ba1a1a] hover:bg-[#ba1a1a]/90'
              : 'bg-[#2F8F5B] hover:bg-[#2F8F5B]/90'
          }`}
        >
          Confirm {isActive ? 'Deactivation' : 'Activation'}
        </button>
      </ModalFooter>
    </ModalShell>
  )
}

function UserModals({
  modalType,
  user,
  attempt,
  attemptNumber,
  onClose,
  onBack,
  onSelectAttempt,
  onConfirmStatusChange,
}) {
  if (!modalType || !user) return null

  if (modalType === 'details') {
    return <AccountDetails user={user} onClose={onClose} />
  }
  if (modalType === 'history') {
    return (
      <AssessmentHistory
        user={user}
        onClose={onClose}
        onSelectAttempt={onSelectAttempt}
      />
    )
  }
  if (modalType === 'detail' && attempt) {
    return (
      <AssessmentDetail
        user={user}
        attempt={attempt}
        attemptNumber={attemptNumber}
        onClose={onClose}
        onBack={onBack}
      />
    )
  }
  if (modalType === 'confirm') {
    return (
      <ConfirmStatusChange
        user={user}
        onClose={onClose}
        onConfirm={onConfirmStatusChange}
      />
    )
  }
  return null
}

export default UserModals
