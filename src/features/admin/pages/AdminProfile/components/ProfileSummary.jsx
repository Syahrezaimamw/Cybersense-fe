import { getAdminInitials } from '../../../utils/adminIdentity'

function ProfileSummary({ identity }) {
  return (
    <section className="flex max-w-3xl flex-col justify-between gap-4 rounded-xl bg-white p-6 shadow-sm sm:flex-row sm:items-center">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 flex-shrink-0 select-none items-center justify-center rounded-full bg-[#022448] text-xl leading-7 font-bold tracking-tight text-white">
          {getAdminInitials(identity.name)}
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl leading-7 font-semibold text-[#121c2a]">
              {identity.name}
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ceddfe] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold text-[#022448]">
              <span className="material-symbols-outlined text-[14px]">
                shield_person
              </span>
              Administrator
            </span>
          </div>
          <span className="text-sm leading-[22px] text-[#505f7b]">
            {identity.email}
          </span>
        </div>
      </div>
    </section>
  )
}

export default ProfileSummary
