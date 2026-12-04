import { useState } from 'react'
import ChangePasswordModal from './ChangePasswordModal'

function AccountSecurity({ onPasswordUpdated }) {
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false)

  const handlePasswordUpdate = () => {
    setIsPasswordModalOpen(false)
    onPasswordUpdated()
  }

  return (
    <>
      <section className="rounded-xl bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-col">
          <h2 className="text-base leading-6 font-semibold text-[#121c2a]">
            Account Security
          </h2>
          <p className="text-xs leading-[18px] text-[#505f7b]">
            Manage your account password.
          </p>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#c4c6cf]/20 bg-[#eff4ff]/60 p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-[#ceddfe] text-[#022448]">
              <span className="material-symbols-outlined text-[24px]">key</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm leading-5 font-semibold text-[#121c2a]">
                Password
              </span>
              <span className="text-xs leading-[18px] text-[#505f7b]">
                Update your account password.
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsPasswordModalOpen(true)}
            className="flex h-[38px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#c4c6cf]/60 bg-white px-4 text-xs leading-4 font-medium text-[#022448] shadow-sm transition-colors hover:bg-[#eff4ff]"
          >
            <span className="material-symbols-outlined text-[16px]">
              edit_note
            </span>
            <span>Change Password</span>
          </button>
        </div>
      </section>

      {isPasswordModalOpen && (
        <ChangePasswordModal
          onClose={() => setIsPasswordModalOpen(false)}
          onPasswordUpdated={handlePasswordUpdate}
        />
      )}
    </>
  )
}

export default AccountSecurity
